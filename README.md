# WFH / Leave Report Automation (Google Apps Script)

This Google Apps Script automates the collection of **WFH** and **Leave** emails from Gmail, generates a **PDF report**, and stores **reason snippets** into Google Drive as text files. It also emails the generated PDF report to the active user.

## Features
- Scans Gmail for emails with `WFH` or `Leave` in the subject (last 31 days).
- Creates weekly and monthly summary reports.
- Saves WFH/Leave reasons as text files in Google Drive under `WFH-Reasons-Export` folder.
- Generates a **PDF summary report** and emails it to the active user.

## Setup Instructions
1. Go to [Google Apps Script](https://script.google.com/).
2. Create a new project and add the files from this repo:
   - `Code.js` (main script)
   - `appsscript.json` (project settings)
3. Deploy the script or run manually.
4. Adjust Gmail search query if needed:
   ```js
   GmailApp.search('subject:(WFH OR Leave) newer_than:31d');
   ```
5. The PDF report will be emailed to the **logged-in Google account** (placeholder in script).

## Notes
- No personal email IDs are stored in the repo; replace placeholders where needed.
- Reports are stored in your Google Drive and mailed only to the script runner.
- Customize folder name, search query, and report format if required.

## Example Output
- **Weekly Table**: WFH/Leave requests in the last 7 days.
- **Monthly Table**: WFH/Leave requests in the last 31 days.
- PDF report emailed with structured summary.

---

## ⚙️ Future Enhancements
- Push reports to Google Sheets instead of just PDF.
- Add filters for specific teams or email addresses.
- Schedule automatic execution via Google Apps Script Triggers.
