# Design rationale
 
Written by Senne (design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.
 
Why our site looks and behaves the way it does. It is read by whoever changes the design later, so they know what each choice protects.
 
## Sketches
 
- **Our sketches:**

  ![Home page and study room page sketched at phone width](./sketch-phone.jpg)

  ![Study room detail page sketched at laptop width](./sketch-laptop.jpg)

- **What we changed between them:** We moved the booking form and time slots closer together so users can see availability and book without extra navigation, and kept the main navigation bar short and easy to scan on both phone and laptop.
 
## Palette and type
 
| Colour (its name and value) | What it is used for |

| --- | --- |

| `--color-bg` (`#f8f6f2`, soft off-white) | Page background |

| `--color-surface` (`#ffffff`, white) | Study room cards, form fields and sticky booking sidebar |

| `--color-surface-muted` (`#e5e7eb`, light grey) | Disabled **Full** time slot buttons and subtle borders |

| `--color-text` (`#1f2933`, dark slate) | Body text, headings, form labels and **Full** badge text |

| `--color-primary` (`#3f5e73`, slate blue) | Primary buttons, active navigation link and inline links |

| `--color-accent` (`#c98a2e`, warm amber) | Visible keyboard focus outline and subtle highlights |
 
| Text colour | Background colour | Contrast ratio | Measured with |

| --- | --- | --- | --- |

| `#1f2933` (dark slate) | `#f8f6f2` (soft off-white) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker |

| `#1f2933` (dark slate) | `#ffffff` (white) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker |

| `#1f2933` (dark slate) | `#e5e7eb` (light grey, **Full** label) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker |

| `#ffffff` (white) | `#3f5e73` (slate blue button) | Verify in tool (target: >= 4.5:1) | WebAIM Contrast Checker |
 
- **Our fonts and sizes:** Clean sans-serif typeface for body text (`1rem` / 16px, line height `1.5–1.6`) with clearly scaled headings (`h1` largest for page titles, `h2` for main sections such as *Available Time Slots* and *Facilities*).

- **Why these colours and fonts fit our users:** The palette feels calm and focused rather than noisy, which suits students looking for a quiet study room in Ghent. High-contrast body text and readable sizes make opening hours, facilities and slot availability easy to scan quickly on a phone between classes.
 
## Layout at phone and laptop width
 
| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |

| --- | --- | --- |

| Home (`/`) | Single column: StudieHub open-book icon and menu at the top, hero headline, **Study rooms** button, stacked study room card and **Good to know** notice. | Full top navigation bar (`Home`, `Study rooms`, `About`, `Contact`, `Opening hours`), wide hero section, study room card and **Good to know** notice. |

| Study rooms (`/rooms`) | One column of study room cards with summary, capacity/facilities and a stacked facility filter form (with **Show all rooms** reset link when filtered). | Wider list layout with the facility filter bar above the study room cards so students can filter and compare rooms quickly. |

| Study room detail (`/rooms/<slug>`) | Single column: room title and details, time slots above the booking form, followed by linked facilities and summary. | Two-column layout: room details and linked facilities alongside the time slots and booking form so users do not have to lose context while booking. |

| Facility detail (`/facilities/<slug>`) | Single column showing the facility description and matching study rooms stacked below. | Clean single reading column with the facility description at the top and linked study rooms listed below. |

| About (`/about`), Contact (`/contact`), Opening hours (`/opening-hours`) and Privacy (`/privacy`) | Readable single column with comfortable line spacing and padding. | Centered reading column (no overly wide lines of text) for easy scanning. |
 
## The principles we applied
 
| Principle | What we did | Where it shows on our site |

| --- | --- | --- |

| Visibility of system status (Nielsen's first heuristic) | Every time slot shows availability (or **Full**), the `/rooms` page shows how many rooms match the active filter, and the submit button updates while saving. | Study rooms list (`/rooms`), study room detail page (`/rooms/<slug>`) and booking form. |

| Error prevention (Nielsen's fifth heuristic) | Full time slots are disabled and cannot be selected, required fields are distinguished from optional fields (`How many people (optional)`, note), and invalid numbers show an inline message. | Booking form on `/rooms/<slug>`. |

| Fitts's Law | On phone width, buttons and form inputs have comfortable padding and clear spacing so they are easy to tap with one hand. | Navigation, `/rooms` filter controls and booking form on `/rooms/<slug>`. |

| Signifiers | Available buttons look clickable with clear borders and contrast, and full slots show the text label **Full** on a muted background — colour is never the only signal. | Time slots list on `/rooms/<slug>` and buttons across the site. |

| Recognition rather than recall (Nielsen's sixth heuristic) | Every form input keeps a visible label above it (never relying on placeholder text alone), and each room card on `/rooms` shows key info directly before clicking through. | `/rooms` cards and booking form on `/rooms/<slug>`. |
 
## Forms and feedback
 
**Form:** Study room booking form on `/rooms/<slug>`
 
| State | What the user sees |

| --- | --- |

| Empty | All time slots listed (full ones marked **Full** and disabled), followed by **Name** (required), **E-mail** (required), **How many people (optional)** and **Note** (optional). Every field has a visible label. |

| Pending | The submit button changes state and is disabled until the answer comes back, preventing double clicks. |

| Invalid | If a required field is empty, the e-mail address is missing an `@`, or the group size is outside the allowed whole-number range, a clear message appears under that field. Everything the user typed stays in the form. |

| Full | If the chosen time slot filled up while the user was typing, the booking is refused with a message saying the slot is now full and to choose another open slot. The slot list updates to show **Full**, while the typed values stay. |

| Failed | The message states honestly that the booking was not saved and invites the user to try again; everything typed stays. If no answer comes back at all, the page states that it cannot tell whether the booking was saved and that pressing the button again will not book twice. |

| Repeated | Sending the same form twice (by a double click or retry) saves only one booking. |

| Saved | Redirects to `/rooms/<slug>/booked` with the confirmation that the booking is saved (with a notice that this is a practice project using made-up details). |
 
## What makes it our own
 
- **What differs from the starter:** Beyond the StudieHub colour palette, we replaced the bike icon with an open-book icon in the header next to **StudieHub**, rewrote all copy for quiet student study spaces in Ghent, renamed the starter's clinic to **Study rooms** (`/rooms`) with our own **Facilities** many-to-many link (`/rooms/<slug>` ↔ `/facilities/<slug>`), added an optional **How many people (optional)** field to the booking form, and updated `/rooms` to show room details and a **Show all rooms** filter reset link.

- **What we kept from the starter, and why it fits our users:** We kept the clean single-column form layout and the clear confirmation page pattern because students reserving a desk on a phone need a fast, predictable flow without extra steps or account creation.

 