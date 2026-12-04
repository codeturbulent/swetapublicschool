# Sweta Public School

An early school-information website with a responsive landing page, announcements, and a photo gallery. This was one of my first complete client-style deployments.

**Live:** https://codeturbulent.github.io/swetapublicschool/

## Stack

Static HTML, CSS, and vanilla JavaScript on GitHub Pages. The original announcements experiment used Google Sheets/Apps Script and Sheetson.

## Security cleanup

The old public `admin.html` contained a client-side spreadsheet write credential. It has been replaced with a retired-admin notice. **The previously exposed credential must still be revoked/rotated at the provider**; removing it from the latest commit does not remove it from Git history or invalidate it.

A future admin should use authenticated server-side writes, per-user authorization, input validation, rate limiting, and server-side secrets. Do not restore direct browser-to-spreadsheet writes with a shared bearer token.