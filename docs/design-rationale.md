For teams; a learner working alone can delete this file.
Written by Senne (design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.
 
# Design rationale

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:**
![Home page and study room page sketched at phone width](./sketch-phone.jpg)
![Study room detail page sketched at laptop width](./sketch-laptop.jpg)
- **What we changed between them:** Other location

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-bg` (`#f8f6f2`, soft off-white) | Page background | 
| `--color-surface` (`#ffffff`, white) | Study room cards, form fields and sticky booking sidebar | 
| `--color-surface-muted` (`#e5e7eb`, light grey) | Disabled **Full** time slot buttons and subtle borders | 
| `--color-text` (`#1f2933`, dark slate) | Body text, headings, form labels and **Full** badge text | | `--color-primary` (`#3f5e73`, slate blue) | Primary buttons, active navigation link and inline links | 
| `--color-accent`(`#c98a2e`, warm amber) | Visible keyboard focus outline and subtle highlights |
 

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#1f2933` (dark slate) | `#f8f6f2` (soft off-white) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker | 
| `#1f2933` (dark slate) | `#ffffff` (white) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker | 
| `#1f2933` (dark slate) | `#e5e7eb` (light grey, **Full** label) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker | 
| `#ffffff`(white) | `#3f5e73` (slate blue button) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker |

- **Our fonts and sizes:** Clean sans-serif typeface for body text (`1rem` / 16px, line height `1.5–1.6`) with clearly scaled headings (`h1` largest for page titles, `h2` for main sections such as *Available Time Slots* and *Facilities*).
- **Why these colours and fonts fit our users:** The palette is taken directly from the StudieHub logo (slate blue, warm amber and muted off-white). It feels calm and focused rather than noisy, which suits students looking for a quiet study room in Ghent. High-contrast body text and readable sizes make opening hours, rules and slot availability easy to scan quickly on a phone between classes.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | Single column: StudieHub logo and menu button at the top, hero headline, quick buttons to Study rooms and Facilities, and stacked study room cards. | Full top navigation bar (`Home`, `Study rooms`, `Facilities`, `About`, `Contact`), wide hero section and study room cards arranged in a row. | 
| Study rooms (`/study-rooms`) | One column of study room cards with location, opening hours and facility tags stacked vertically. | Responsive multi-column grid of study room cards so students can compare locations and hours side by side. | 
| Study room detail (`/study-rooms/<slug>`) | Single column: room title and location, full-width time slot buttons above the booking form, followed by facilities, quiet-study rules and "What to bring". | Two-column layout: room photo, facilities, quiet-study rules and "What to bring" on the left; sticky sidebar with time slots and the booking form on the right so users never have to scroll back up. | 
| Facilities (`/facilities`) and detail (`/facilities/<slug>`) | Stacked list of facility cards; on a facility page, matching study rooms appear in one column. | Grid of facility cards; on a facility page, description at the top and matching study rooms in a clean grid below. | 
| About (`/about`), Contact (`/contact`) and Privacy (`/privacy`) | Readable single column with comfortable line spacing and padding. | Centered reading column (no overly wide lines of text) for easy scanning. |
has context menu

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status (Nielsen's first heuristic) | Every time slot shows the exact number of seats left (for example `4 seats left`, `2 seats left` or `FULL`), and the submit button updates while saving. | Study room detail page (`/study-rooms/<slug>`) and the booking form. | 
| Error prevention (Nielsen's fifth heuristic) | Full time slots are disabled and cannot be selected, and required fields (`Name`, `Test E-mail`) are clearly distinguished from the optional `Note` field. | Booking form on `/study-rooms/<slug>`. | 
| Fitts's Law | On phone width, every available time slot and the booking submit button span the full width with generous vertical padding so they are easy to tap with one hand. | Study room detail page (`/study-rooms/<slug>`). | 
| Signifiers | Available time slots clearly look like clickable buttons. Full slots show the text label **Full** on a muted background and are no longer interactive — colour is never the only signal. | Time slots list on `/study-rooms/<slug>`. | 
| Recognition rather than recall (Nielsen's sixth heuristic) | Every form input keeps a visible label above it (never relying on placeholder text alone), and the room's facilities and "What to bring" list stay visible alongside the booking form on laptop width. | Booking form on `/study-rooms/<slug>`. |
 

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Study room booking form on `/study-rooms/<slug>`

| State | What the user sees |
| --- | --- |
| Empty | All time slots listed (full ones marked **Full** and disabled), followed by **Name** (required), **Test E-mail** (required) and **Note** (optional). Every field has a visible label. | 
| Pending | The submit button changes to *"Saving your booking…"* and is disabled until the answer comes back, preventing double clicks. | 
| Invalid | If a required field is empty or the e-mail address is missing an `@`, a clear message appears next to that field explaining what to fix. Everything the user typed stays in the form. | 
| Full | If the chosen time slot filled up while the user was typing, the booking is refused with a message saying the slot is now full and to choose another open slot. The slot list updates to show **Full**, while the typed name, e-mail and note stay. | 
| Failed | The message states honestly that the booking was not saved and invites the user to try again; everything typed stays. If no answer comes back at all, the page states that it cannot tell whether the booking was saved and that pressing the button again will not book twice. | 
| Repeated | Sending the same form twice (by a double click or retry) saves only one booking. | 
| Saved | Redirects to `/study-rooms/<slug>/booked` with the confirmation: *"Your booking is saved. This is a practice project: use made-up details; no one will contact you."* |
 

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** Beyond the StudieHub colour palette, we added our custom StudieHub logo (`studiehub-logo.png`) in the header and favicon, rewrote all copy for quiet student study spaces in Ghent, renamed clinics/workshops to **Study rooms** and **Facilities** with a public two-way many-to-many link (`/study-rooms/<slug>` ↔ `/facilities/<slug>`), and moved the time slots above the rules on mobile with a sticky booking sidebar on laptop. 
- **What we kept from the starter, and why it fits our users:** We kept the clean single-column form layout and the clear confirmation page pattern because students reserving a desk on a phone need a fast, predictable flow without extra steps or account creation.
