# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we show an interactive map of where to find StudieHub on the Contact page, and from which service? 
- **The need or requirement behind it:** Students booking a study room in Ghent need to find the building quickly before their time slot starts (supporting the informational task and requirement R4/R5 from D2). We need to choose a simple, free map solution before finishing our Contact page.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The campus address as plain text on `/contact`, zero external requests and nothing to maintain. | €0 and 0 setup time, but students have to copy the address and look up the location in another app. | 
| OpenStreetMap (embedded iframe) | An interactive map with a marker right on `/contact` and a link to open the full map on its own page, with no account or API key required. | €0 and about 10 minutes to add via recipe R11. Uses volunteer-run servers with no service-level guarantee (SLA), and loads an external iframe that receives each visitor's IP address. | 
| Cal.com (booking calendar) | An external scheduling widget for appointments. | Extra third-party account and unnecessary overlap, since StudieHub already has its own built-in booking form and time slots stored in our database. | 
| Resend (confirmation e-mails) | Automated e-mail confirmations after booking. | Requires an external account, API key and domain verification, and our practice project explicitly uses made-up test e-mail addresses with no real e-mails sent. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** We chose an embedded map from OpenStreetMap on the Contact page (`/contact`).
- **What we installed, and where its settings are:** Once added (following recipe R11), the `<iframe>` code and fallback link live directly in `src/app/(site)/contact/page.tsx`with the `bbox` and `marker` coordinates for our Ghent location (no API key or extra environment variables needed). 
- **How we checked that it does what we expected:** Once deployed, we will open `/contact` on the live site on both a phone and a laptop, confirm that the map shows the marker on the right location in Ghent, and verify that the fallback link below the map opens the same place on `openstreetmap.org`. -
- **Who took part in the decision:** Senne (releases and repository, design and accessibility), Jana (content model and data) and Keanu (informational and transactional tasks).

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:**
  - OpenStreetMap's `Share → HTML` embed needs no account, no API key and no extra dependencies, keeping our codebase simple and easy to maintain.
  - OpenStreetMap data is free for educational and personal projects under the Open Database License (ODbL), as long as OpenStreetMap contributors are credited (the embed includes attribution automatically).
  - It is directly supported by the course's suggested integration list and recipe R11. - **What this evidence cannot tell us:** OpenStreetMap's documentation cannot tell us how many students actually use the embedded map instead of tapping the address or opening a navigation app on their phone. We will watch how users find the location during our usability test (D6).
 

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No account and €0. About 10–15 minutes to embed the iframe in `src/app/(site)/contact/page.tsx` and update `/privacy`.
- **Who maintains it:** Senne (releases and repository) and Keanu (informational task) check that the marker coordinates and `/privacy` notice stay accurate.
- **What we give up:** We give up custom styling and a service-level guarantee (SLA), because OpenStreetMap's default servers are donation-funded with fair-use limits for high-traffic or commercial sites. - **How we could leave the service later:**Delete the `<iframe>` and map link from `src/app/(site)/contact/page.tsx` (leaving the address as plain text) and remove the OpenStreetMap note from `/privacy`.
- **The personal data that leaves our site, and whether it needs a cookie banner:** When `/contact` loads, the browser requests the map from `openstreetmap.org`, which receives each visitor's IP address and basic browser request headers. We state this clearly on `/privacy`. No cookies are needed for our own site, and the iframe is set to `loading="lazy"` so it only loads when a visitor scrolls to it.
- **What happens to our site when the service is down:** The rest of `/contact` still works normally and displays the campus address, opening hours and e-mail as plain text, along with the fallback link.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Using OpenStreetMap – OpenStreetMap Wiki | https://wiki.openstreetmap.org/wiki/Using_OpenStreetMap | 16 December 2026 | | Export (Embeddable HTML) – OpenStreetMap Wiki | https://wiki.openstreetmap.org/wiki/Export | 16 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We will review this decision when StudieHub changes location in Ghent, when traffic outgrows OpenStreetMap's fair-use policy, or when the embedded map stops loading on the live site.
 
