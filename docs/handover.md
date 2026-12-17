# Hand-over
Written by Senne (releases and repository, research and testing, design and accessibility), with Jana (content model and data) and Keanu (informational and transactional tasks) — Team 28.
 
Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>We will review this decision when StudieHub changes location in Ghent, when traffic outgrows OpenStreetMap's fair-use policy, or when the embedded map stops loading on the live site.

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** `https://studiehub-groupproject.vercel.app`
 
- **Repository:** `https://github.com/Janaderouck/studiehub-team28`
GitHub - Janaderouck/studiehub-team28
Contribute to Janaderouck/studiehub-team28 development by creating an account on GitHub.
 
- **Admin screen:** `https://studiehub-groupproject.vercel.app/admin`
Dashboard
Payload is a headless CMS and application framework built with TypeScript, Node.js, and React.
 

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | `Janaderouck` (team member account; Jana, Senne and Keanu collaborate as Team 28) | 
| Vercel | the live site and its settings | Team member Vercel account linked to `Janaderouck/studiehub-team28` *(replace with exact account name if different)* | 
| Neon | the database (connected through Vercel) | Connected via the team's Vercel project (no credentials stored here) | 
| Vercel Blob | the images | Connected via the team's Vercel project (no credentials stored here) |
 

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data lead (Jana) | Editors in `/admin` (Team 28) | *(Fill in date of last `/admin` content edit, or "never")* | 
| Access | Releases and repository lead (Senne) | `Janaderouck` (GitHub) and Vercel project owner; editors in `/admin` | never | 
| Updates | Releases and repository lead (Senne) | `Janaderouck` (GitHub) and Vercel project owner | never | | Monitoring | Research and testing lead (Senne) | Team 28 members in Vercel Analytics and `/admin` | never | 
| Backup and restore | (Keanu) | Neon / Vercel project owner only | never | 
| Ownership | (Keanu) | `Janaderouck` (GitHub) and Vercel project owner | never |
 

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** Jana (content model and data) and Keanu (informational and transactional tasks) manage study rooms, facilities, time slots, bookings and page texts (`Home`, `About`, `Contact`, `Privacy`) in `/admin`.
- **How a new editor gets an account:** An existing administrator in `/admin` creates a new editor account inside Payload Admin → **Users**.
- **What needs a developer:** Adding or changing collections, fields, database migrations, the layout, the OpenStreetMap embed coordinates (`src/app/(site)/contact/page.tsx`) or environment variables (`NEXT_PUBLIC_ANALYTICS`).
 

## Left out, and in which order

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list of everything that is not built: your ideas, the findings in
`docs/test-report.md` that are still open, and the requirements that still say "not yet" in
`docs/requirements.md`. Put first what users and the organisation lose most without, and add a line
for each item. Under the list, say what does not work yet, was never tested or could break, and what
to do about it.

**Example:** 1. A waiting list for full events: today a user who meets a full event cannot hear that
a seat came free. Not tested: nobody has tried the reservation form with a screen reader on a phone.
Test it before the library announces the site.

</td></tr></table>
1. **Transfer accounts to a permanent organisation owner (Ownership):** Right now GitHub, Vercel, Neon and Vercel Blob sit under a student team member's account. If that member leaves, nobody else can update the site or manage secrets.
2. **Practice a database backup and restore:** A database exists on Neon, but nobody has ever restored a copy on test data. Without testing a restore, accidental data loss cannot be recovered reliably. 
3. **Complete OpenStreetMap (R11) and Vercel Web Analytics setup + verify live:** Ensure `NEXT_PUBLIC_ANALYTICS=vercel` is enabled in Vercel, the OpenStreetMap iframe is live on `/contact`, and `/privacy` documents both services clearly. 
4. **Screen reader test on a phone (open item from `docs/test-report.md`):** Nobody has tested the booking form with VoiceOver or TalkBack on a phone. A user who relies on a screen reader may miss whether a time slot is full or how many seats remain. 
5. **Slow mobile network testing (open item from `docs/test-report.md`):** Testing on a weak mobile connection has not been done yet, so slow form submissions could confuse users or cause accidental retries. 
6. **Any remaining `not yet` requirements from `docs/requirements.md`:**

- **What does not work yet, or could break:** Bookings use test data only; no real e-mails are sent. OpenStreetMap's embedded map depends on volunteer-run servers with no SLA. Vercel Hobby Analytics keeps only 1 month of aggregated data and pauses collection after a 3-day grace period if the 50,000 events/month limit is reached. 
- **What to do about it:** Keep the plain-text address and fallback link on `/contact` so visitors can still find the location if the map is down. Do a monthly manual test booking on the live site to confirm the form still works, and schedule a screen-reader check before any real student launch.
 

## How you will know it works

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write two or three measures, one list item each. Each measure says what is counted,
where it is read, and the number that would make the owner act. Write that number in figures.

**Example:** Seats reserved per event, read in `/admin` every week. With 0 reservations 3 days
before an event, do the reservation task yourself on the live site.

</td></tr></table>

- **Bookings saved per week**, read in `/admin` → **Bookings** every week. With **0** bookings for **2**consecutive weeks during the academic term, complete the booking task yourself on the live site to make sure the form is not broken.
- **Visits to `/study-rooms` and `/study-rooms/<slug>`**, read in Vercel's **Analytics** tab every month. If visits drop by **50%** or more from one month to the next, check that the home page and navigation bar links still work and that the site is live.
- **Broken or outdated room/facility pages**, checked by opening `/study-rooms`, `/facilities`and `/contact` once a month on a phone. If **1** or more links return a 404 or missing map, open a fix pull request immediately.
 

How to run, change and deploy the site safely:

<table width="100%"><tr></tr><tr><td>

**Guidance.** The lines below hold the starter's own rules and the course's default steps. Keep the
two steps "How a change goes live" and "How we go back", or change them to your own steps: who
merges, the checks that must pass, and how you go back to the version before. Vercel's **Instant
Rollback** runs no build, so go back with **Revert**.

**Example of a step of your own:** A change to the reservation form is merged only after a second
member has tried it on the preview.

</td></tr></table>

- On your own computer: `docs/guides/local-setup.md`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`.
 
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. Never use Vercel's **Instant Rollback** for this: it runs no build. A revert leaves the database as it is: a migration that has already run stays.
 
