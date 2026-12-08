// Update checks. Web/PWA: service worker detects new files. Android app: compares build number with the latest GitHub release.
export const isApk = () => location.hostname === "appassets.androidplatform.net";
let approved = false;

export async function buildInfo() {
  try { return await (await fetch("build.json", { cache: "no-store" })).json(); } catch { return { build: 0, repo: "" }; }
}

export async function checkApk() {
  const i = await buildInfo();
  if (!i.repo) return { state: "local", build: i.build };
  const r = await fetch(`https://api.github.com/repos/${i.repo}/releases/latest`);
  if (!r.ok) throw new Error("GitHub answered " + r.status);
  const j = await r.json(), m = /build-(\d+)/.exec(j.tag_name || ""), latest = m ? +m[1] : 0;
  const apk = (j.assets || []).find((a) => /\.apk$/.test(a.name));
  return { state: latest > i.build ? "new" : "ok", build: i.build, latest, url: apk ? apk.browser_download_url : j.html_url };
}

export function watchWeb(onNew) {
  if (isApk() || !("serviceWorker" in navigator) || location.protocol === "file:") return null;
  const ask = (w) => onNew(() => { approved = true; w.postMessage("skip"); });
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (approved) location.reload(); });
  const ready = navigator.serviceWorker.register("sw.js").then((reg) => {
    if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const w = reg.installing;
      if (w) w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) ask(w); });
    });
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
    return reg;
  }).catch(() => null);
  return ready;
}
