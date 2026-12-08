// Code Lab: JavaScript runs in a sandboxed iframe, Python via Pyodide, SQL via sql.js (SQLite).
// C, C++, C#, Java, Kotlin, Go, Rust and Bash use the public Judge0 CE service (needs internet).
export const LANGS = {
  javascript: { name: "JavaScript", start: 'console.log("Hello, Melalf!");' },
  python: { name: "Python", start: 'print("Hello, Melalf!")' },
  sql: { name: "SQL (SQLite)", start: "CREATE TABLE t (id INTEGER, name TEXT);\nINSERT INTO t VALUES (1, 'Ann');\nSELECT * FROM t;" },
  c: { name: "C", id: 50, local: "pkg install clang\nclang main.c -o main && ./main", start: '#include <stdio.h>\nint main(void) {\n    printf("Hello, Melalf!\\n");\n    return 0;\n}' },
  cpp: { name: "C++", id: 54, local: "pkg install clang\nclang++ main.cpp -o main && ./main", start: '#include <iostream>\nint main() {\n    std::cout << "Hello, Melalf!" << std::endl;\n}' },
  csharp: { name: "C#", id: 51, local: "install the .NET SDK, then: dotnet run", start: 'using System;\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, Melalf!");\n    }\n}' },
  java: { name: "Java", id: 62, local: "pkg install openjdk-17\njavac Main.java && java Main", start: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Melalf!");\n    }\n}' },
  kotlin: { name: "Kotlin", id: 78, local: "pkg install kotlin\nkotlinc main.kt -include-runtime -d main.jar && java -jar main.jar", start: 'fun main() {\n    println("Hello, Melalf!")\n}' },
  go: { name: "Go", id: 60, local: "pkg install golang\ngo run main.go", start: 'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Hello, Melalf!")\n}' },
  rust: { name: "Rust", id: 73, local: "pkg install rust\nrustc main.rs && ./main", start: 'fn main() {\n    println!("Hello, Melalf!");\n}' },
  bash: { name: "Bash", id: 46, local: "bash script.sh", start: 'echo "Hello, Melalf!"\nfor i in 1 2 3; do echo $i; done' },
};

const loadScript = (src) => new Promise((ok, bad) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => bad(new Error("Could not load " + src + " (internet needed the first time)")); document.head.append(s); });
let py, sqlDb;

function runJS(code, out) {
  return new Promise((done) => {
    const f = document.createElement("iframe");
    f.sandbox = "allow-scripts"; f.hidden = true;
    const h = (e) => { if (e.source === f.contentWindow && e.data && e.data.t === "log") out(e.data.m); };
    window.addEventListener("message", h);
    const end = () => { window.removeEventListener("message", h); f.remove(); done(); };
    const safe = code.replace(/<\/script/gi, "<\\/script");
    f.srcdoc = "<script>const __s=(m)=>parent.postMessage({t:'log',m:m},'*');console.log=(...a)=>__s(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '));console.error=console.warn=console.log;addEventListener('error',e=>__s('Error: '+e.message));addEventListener('unhandledrejection',e=>__s('Error: '+e.reason));try{\n" + safe + "\n}catch(e){__s('Error: '+e.message)}<\/script>";
    document.body.append(f);
    setTimeout(end, 3000);
  });
}

async function runPython(code, out) {
  if (!py) {
    out("Loading Python (first time only)…");
    await loadScript("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
    py = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" });
  }
  py.setStdout({ batched: (s) => out(s) });
  py.setStderr({ batched: (s) => out(s) });
  try { await py.runPythonAsync(code); } catch (e) { out(String(e.message || e)); }
}

async function runSQL(code, out) {
  if (!sqlDb) {
    out("Loading SQLite (first time only)…");
    const base = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/";
    await loadScript(base + "sql-wasm.js");
    const SQL = await initSqlJs({ locateFile: (f) => base + f });
    sqlDb = new SQL.Database();
  }
  try {
    const res = sqlDb.exec(code);
    if (!res.length) out("OK (no rows returned)");
    res.forEach((t) => { out(t.columns.join(" | ")); t.values.forEach((v) => out(v.join(" | "))); });
  } catch (e) { out("SQL error: " + e.message); }
}

async function runRemote(L, code, stdin, out) {
  out("Compiling on a remote server (Judge0)…");
  const r = await fetch("https://ce.judge0.com/submissions?base64_encoded=false&wait=true", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ source_code: code, language_id: L.id, stdin }) });
  if (!r.ok) throw new Error("Server answered " + r.status);
  const j = await r.json();
  [j.compile_output, j.stdout, j.stderr, j.message].filter(Boolean).forEach((t) => out(t));
  out("— " + (j.status ? j.status.description : "finished"));
}

export function createLab() {
  const el = document.createElement("section");
  el.className = "lab";
  el.innerHTML = `<div class="term-bar"><b>Code Lab</b><select id="lang">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}</select><span class="sp"></span><button id="run">▶ Run</button></div>
<textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
<input id="stdin" class="search" placeholder="Input for the program (optional, remote languages)">
<pre id="out" class="code" aria-live="polite"></pre><p class="muted" id="hint"></p>`;
  const $ = (s) => el.querySelector(s);
  const sel = $("#lang"), ta = $("#code"), out = $("#out");
  const note = () => {
    const L = LANGS[sel.value];
    $("#hint").textContent = L.id ? "Runs on a remote compiler, so your code is sent to a third-party server and internet is needed. Offline in Termux: " + L.local.replace(/\n/g, " ; ") : sel.value === "python" ? "Python and SQL run inside your device after one download. JavaScript runs fully offline." : "";
  };
  const setLang = (k, code) => { sel.value = LANGS[k] ? k : "javascript"; ta.value = code || LANGS[sel.value].start; out.textContent = ""; note(); };
  sel.onchange = () => setLang(sel.value);
  ta.addEventListener("keydown", (e) => { if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); } });
  $("#run").onclick = async () => {
    const k = sel.value, L = LANGS[k], btn = $("#run");
    out.textContent = ""; btn.disabled = true;
    const say = (t) => { out.textContent += t + "\n"; };
    try {
      if (k === "javascript") await runJS(ta.value, say);
      else if (k === "python") await runPython(ta.value, say);
      else if (k === "sql") await runSQL(ta.value, say);
      else await runRemote(L, ta.value, $("#stdin").value, say);
    } catch (e) { say("Could not run: " + e.message + "\nCheck your internet connection, or run it offline in Termux: " + (L.local || "")); }
    btn.disabled = false;
  };
  setLang("javascript");
  return { el, load: setLang };
}
