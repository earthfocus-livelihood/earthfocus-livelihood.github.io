# Livelihood patch report – source code

Website: https://earthfocus-livelihood.github.io (repo root `index.html` is the built file — do **not** edit it by hand).

## Files
| File | What it is |
|---|---|
| `livelihood-report.html` | **The app's source** (all tabs, charts, Monthly report, language switch). Edit this. |
| `build_site.py` | Turns `livelihood-report.html` into the website file `index.html` (embeds logos, adds the data API link, packs the script). |
| `logo-dark.png`, `logo-white.png` | Earth Focus logos used by the build. |
| `Code.gs` | Google Apps Script (project "Livelihood patch report app", owner rajesh@earthfocus.in). Reads the Google Sheets and serves JSON to the website. |

## How to make a change (e.g. with Claude in a new chat)
1. Download this `source` folder from GitHub.
2. Edit `livelihood-report.html`.
3. Run `python3 build_site.py` in the same folder → it writes `index.html`.
4. Upload that `index.html` to the **root** of this repo (GitHub → Add file → Upload files). GitHub Pages updates in 1–2 minutes.
5. Also upload the edited `livelihood-report.html` back into `source/` so the next change starts from it.

## Data flow
Google Sheets → Apps Script (`Code.gs`, deployed as web app, `?api=1&path=...`) → website.
- Live (≈10 min cache): Daily data, Shikra tasks, Issues, Outreach, Patch and Donor.
- Daily 6 am (trigger `refreshSlowData`): expenses from 49 patch workbooks (`WORKBOOKS` list in `Code.gs`), survival (Summary Patch Sheet), beneficiaries & members (Beneficiary details tab + EFF Baseline Survey).
- Trigger `warmBundle` every 10 min keeps the website fast.

If `Code.gs` changes: paste it in the Apps Script editor → Save → Deploy → Manage deployments → Edit → **New version** → Deploy (same URL stays).

## Notes
- New patch: add its workbook to `WORKBOOKS` in `Code.gs`.
- Keep the Sheet's Donor tab on “सभी डोनर / सभी क्लस्टर / सभी पैच”, else beneficiary data is not refreshed.
- The site is public: farmer names, mobile numbers and income are visible to anyone with the link.
