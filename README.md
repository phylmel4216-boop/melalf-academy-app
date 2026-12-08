# Melalf Cyber Academy v5.1

17 books, 666 chapters, 4,464 pages: 8 cybersecurity tracks, Termux, Kotlin, Backend, Python, C, C++, C#, JavaScript and Databases.

- **Reader:** book > chapter > pages, with quizzes and saved progress.
- **Terminal:** simulated Kali/Termux shell (safe, lab-only network commands).
- **Code Lab:** JavaScript (offline), Python and SQLite (after one download), C/C++/C#/Java/Kotlin/Go/Rust/Bash via the public Judge0 compiler (needs internet; code is sent to that server).
- **Menu:** update check, install app, theme colors, text size, share, reset, about.
- **Updates:** Android app compares its build number with the latest GitHub release and asks before downloading; the web/PWA version asks before reloading into a new version.
- **Exit:** swipe back twice to leave the Android app.

## Build
Push to GitHub. `.github/workflows/build-apk.yml` builds `Melalf-Academy.apk` (Releases + Artifacts) and deploys the web version to GitHub Pages.
