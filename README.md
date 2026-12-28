# Bella Notte · Madison & Grant

Wedding website for Madison Lumpkin & Grant Penton · Friday, January 7, 2028 · Orlando, Florida.
Ceremony at 3:00 PM in the chapel of Holy Family Catholic Church; reception 6:00–9:00 PM at Loews Portofino Bay Hotel at Universal Orlando.
It is a plain HTML/CSS/JavaScript site: no build step, no installs.

```
index.html              all page content (Home, Our Story, Travel, Schedule, RSVP, Registry, Important)
css/main.css            styling: colors, fonts and layout live in the :root block at the top
js/main.js              site settings (top of file), night sky, countdown, RSVP form
rsvp/apps-script.gs     RSVP backend to paste into Google Apps Script
img/                    photos, harbor illustration, favicon, link-preview image
```

## Preview on your computer

From this folder, run `python -m http.server 8080` and open <http://localhost:8080>.
Add `?preview` to the address (<http://localhost:8080/?preview>) to see the RSVP form and registry before they open to guests.

## Make it yours

1. **Settings.** At the top of `js/main.js`, `date` holds the ceremony date and time; fill in `rsvpDeadline` when you have it.
   The date fills in everywhere on the site and starts the countdown.
2. **Placeholder text.** Search `index.html` for `[` and `EDIT:` to find everything waiting on your details:
   your story, chapter dates, room block, and registry links.
3. **Review the suggested wording** in the Important section (dress code, guest policy, phones during the ceremony)
   and change anything that doesn't fit your plans.
4. **Hotels.** The "Other Hotels in the Area" cards come from the `HOTELS` list near the top of `js/main.js`:
   one line per hotel with its average nightly price (2 beds / 1 bath) and driving distance to the church and Portofino Bay.
   When the Portofino room block is confirmed, add the booking details in the "Our Room Block" panel in `index.html`.
5. **Photos.** Replace `img/story.jpg` (portrait, 3:4) with a different photo for Our Story if you like.

## Turning on RSVPs

Each RSVP is saved to a Google Sheet you own, the guest is marked as responded on your guest list, and you get an email.
It's free and takes about 10 minutes.

1. Create a new Google Sheet, e.g. "Bella Notte RSVPs".
2. In the sheet, open **Extensions → Apps Script**. Delete the sample code, paste in all of `rsvp/apps-script.gs`, and save.
3. In the function menu at the top, choose **setup** and click **Run**. Approve the permissions Google asks for.
   Because it's your own script, Google shows an "unverified app" warning: choose **Advanced → Go to project**.
   This creates two tabs: **RSVPs** and **Guest List**.
4. *(Optional)* List your guests on the **Guest List** tab: a name in column A and seats reserved in column B.
   As people reply, their **RSVP Status**, **Attending Count** and **Responded On** fill in automatically.
   RSVPs from names not on the list are still saved and flagged so you can check them.
5. Click **Deploy → New deployment**, choose type **Web app**, set *Execute as*: **Me** and *Who has access*: **Anyone**, then **Deploy**.
   Copy the **Web app URL**.
6. Paste that URL into `rsvpEndpoint` in `js/main.js`.
7. Test it at `?preview`: submit an RSVP and check that it appears in the sheet and your inbox.

Notifications go to the Google account that deployed the script. To use other addresses, set `NOTIFY_EMAIL` at the top of the script.
If you change the script later, use **Deploy → Manage deployments → Edit → Version: New version** so the URL stays the same.

## Opening RSVP & registry

When formal invitations go out, set `rsvpOpen: true` and `registryOpen: true` in `js/main.js` (and add your registry links in `index.html`).
Until then, guests see a note that each will be accessible after invitations are sent.

## Publishing (GitHub Pages)

In the GitHub repository go to **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save.
The site appears at `https://mblumpkin.github.io/madison-grantwedding/` within a minute or two, and you can connect a custom domain on the same page.
Once it's live, update the `og:image` address in `index.html` to the full URL so link previews show your photo.

## Using the style-sheet fonts

The site uses free Google Fonts chosen to match the Bella Notte style sheet: **Pinyon Script** in place of *Gonte*, and **Antonio** in place of *Cofo Glassier*.
If you own web licenses for the originals, put the `.woff2` files in a `fonts/` folder, add `@font-face` rules to `css/main.css`,
and change `--font-script` and `--font-display` at the top of that file.
