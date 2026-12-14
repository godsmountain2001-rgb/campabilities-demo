CAMP ABILITIES BROCKPORT WEBSITE
A new, accessible version of campabilities.org, built December 2026.

WHAT THIS IS
Fifteen plain HTML pages, one stylesheet, one small script and a font.
There's nothing to install, no database and no build step. Any web server
can host it, including SUNY Brockport's.

TO PUT IT ONLINE
Copy everything in this folder to the web server's public folder.
Keep the "assets" folder next to the pages. index.html is the home page.

TO PREVIEW IT ON YOUR OWN COMPUTER
Double-click index.html. It opens in your browser and every link works.

-------------------------------------------------------------------------
IMPORTANT BEFORE YOU TURN OFF THE OLD WEEBLY SITE

The photos, PDFs, Word files, newsletters and audiobook chapters still load
from the old site, so the new site looks complete today. Those files
disappear when the Weebly account closes. Move them first.

1. Download every file listed in files-to-save.txt (252 uploads).
   On a Mac or Linux computer, open Terminal in this folder and run
       bash save-files.sh
   On Windows, right-click save-files.ps1 and choose "Run with PowerShell".
   Each file lands in an "uploads" folder with the same path it has today.

2. In every .html file, replace
       https://www.campabilities.org/uploads/
   with
       uploads/
   Any text editor with "Replace in files" does this in one step
   (VS Code, Notepad++, BBEdit).

3. Move the two registration forms. The Athlete and Coach registration
   forms live on Weebly today. The athlete form collects children's
   vision conditions, medical details and home addresses, so ask SUNY
   Brockport's IT office which form or camp registration tool the college
   approves for that kind of information before rebuilding it. Then
   replace these two addresses in every page
       https://www.campabilities.org/athletecamper-registration.html
       https://www.campabilities.org/coach-registration.html
   with the new form links.

4. The PayPal buttons work as they are. They use the camp's existing
   PayPal button numbers and keep working on any host.

-------------------------------------------------------------------------
UPDATING THE SITE EACH YEAR

Open the page in any text editor and change the words. Dates for summer
camp appear in the bar at the top of every page, on the home page, and on
For Families and Volunteer. Search for "2027" to find them all.

Every photo needs a short description in its alt="..." text. Name who is
in the photo and what they're doing, in one sentence.

-------------------------------------------------------------------------
WHAT'S BUILT IN FOR ACCESSIBILITY

Built to WCAG 2.1 Level AA, the standard the ADA Title II rule requires
of public universities. Every page passed an automated axe accessibility
scan in both the regular and high contrast displays.

  Written descriptions on every photo
  One main heading per page and a "Skip to main content" link
  Full keyboard use with a bold, two-color focus outline
  Text size and high contrast buttons at the top of every page
  Atkinson Hyperlegible, the Braille Institute's typeface for low vision
  Links that say where they go, and file types named on every download
  The Camp Abilities Story audiobook playable right on the About page
  Works on phones and at large text sizes with no sideways scrolling

Still worth doing: have blind staff, coaches and families try to register,
find the schedule and give, and fix wherever they get stuck.

The font is licensed under the SIL Open Font License (assets/fonts).
