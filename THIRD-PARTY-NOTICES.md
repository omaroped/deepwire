# Third-party notices

DeepWire's own code and lesson content are under the [MIT license](LICENSE).
These bundled parts keep their own licenses:

| Part | Where | License |
|---|---|---|
| Pyodide (Python in the browser) | `public/pyodide/` | MPL-2.0, shipped unmodified · https://github.com/pyodide/pyodide |
| Monaco Editor | `public/monaco/` | MIT · https://github.com/microsoft/monaco-editor |
| IBM Plex Sans, IBM Plex Sans Arabic | `src/app/fonts/ibm-plex-*`, `public/fonts/` | SIL Open Font License 1.1 (`OFL.txt` in each folder) |
| Tajawal | `src/app/fonts/tajawal/` | SIL Open Font License 1.1 (`OFL.txt`) |
| JetBrains Mono | `src/app/fonts/jetbrains-mono/` | SIL Open Font License 1.1 (`OFL.txt`) |
| Noto Kufi Arabic (hero headline, AR) | `src/app/fonts/noto-kufi-arabic/` | SIL Open Font License 1.1 (`OFL.txt`) |
| Space Grotesk (hero headline, EN) | `src/app/fonts/space-grotesk/` | SIL Open Font License 1.1 (`OFL.txt`) |
| npm dependencies | `package.json` | MIT, ISC, Apache-2.0, BSD and MPL-2.0 (each package carries its own license file) |

## Source excerpts

`sources/receipts/` holds short quoted phrases from the Arabic drone course
"كورس الطائرات المسيرة" on YouTube (channel named in each file), used only as
receipts so `scripts/verify-sources.mjs` can prove each quoted fact appears in
its source. The lessons belong to their author; each file links to the video.
