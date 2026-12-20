For teams; a learner working alone can delete this file.
Written by Jana (content model and data), with Keanu (informational and transactional tasks) and Senne (research and testing and design and accessibility) — Team 28.
# Content and structure

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Study room name, location, room type, opening hours, capacity and summary | Where can I study, how many people fit, and when is it open? | StudieHub room fact sheet (made-up data) | Content model and data (Jana) | Study rooms list (`/rooms`), each study room's page (`/rooms/<slug>`) | checked |
| Time slots and remaining seat capacity | Which time slots are still open right now? | Live booking data stored in the database (`timeSlots`, `bookings`) | Study-space coordinator, in `/admin` | Each study room's page (`/rooms/<slug>`) | checked |
| Facilities (e.g. Wi-Fi, power outlets, monitors, whiteboards) | Does this room have the setup I need? | StudieHub room fact sheet | Content model and data (Jana) | Study rooms list (`/rooms`), each study room's page (`/rooms/<slug>`), each facility's page (`/facilities/<slug>`) | checked |
| Locations and room types | Which building or room type fits my group? | StudieHub room fact sheet | Content model and data (Jana) | `/admin` and study room pages | written |
| Announcements | Is there anything important to know about the rooms today? | StudieHub coordinator updates | Study-space coordinator, in `/admin` | Home / Study rooms pages | written |
| Quiet-study rules and "What to bring" list | What rules apply and what should I bring? | StudieHub house rules | Informational task (Keanu) | Each study room's page, About page, Opening hours page | written |
| Booking form labels, group size field and confirmation message | How do I reserve a spot and how do I know it worked? | Requirements D2 (R1, R2, R5) | Transactional task (Keanu) | Each study room's page (`/rooms/<slug>`), confirmation page | checked |
| Privacy notice (test data only, no real personal data) | What happens to my details? | Form fields and course rules | Design and accessibility (Senne) | Privacy page (`/privacy`) | written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Clinics / Study rooms (`clinics`, template renamed in UI to Rooms / Study rooms) | `name`, `slug`, `day`, `startTime`, `endTime`, `summary`, `capacity`, `facilities` (relationship to `facilities`, `hasMany: true`) |
| TimeSlots (`timeSlots`, template) | `clinic`, `startsAt`, `capacity` |
| Bookings (`bookings`, template) | `timeSlot`, `name`, `email`, `groupSize` (optional), `note` |
| Facilities (`facilities`, custom) | `name`, `slug`, `description`, `rooms` (join from `clinics.facilities`) |
| Locations (`locations`, custom) | Building/campus location details |
| Room types (`room-types`, custom) | Room type name and details |
| Announcements (`announcements`, custom) | Short study-space announcements |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Study rooms (`clinics`) and TimeSlots (`timeSlots`) | One-to-many (each time slot belongs to one study room) |
| TimeSlots (`timeSlots`) and Bookings (`bookings`) | One-to-many (each booking is for one time slot) |
| Study rooms (`clinics`) and Facilities (`facilities`) | Many-to-many (stored in `clinics.facilities`; read back via join `rooms` on `facilities`) |

- **Our many-to-many:** Study rooms (`clinics`) and Facilities (`facilities`) — each study room page (`/rooms/<slug>`) lists and links its facilities, and each facility page (`/facilities/<slug>`) lists and links every study room that offers it.
- **Our drawing:**

![Our content model](./content-model.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces StudieHub and gives quick access to study rooms and key info | Study rooms, About, Contact, Opening hours |
| Study rooms | `/rooms` | Lists all available study rooms with summary, capacity/facilities and filter | Each study room's page |
| Study room detail | `/rooms/<slug>` | Shows opening hours, capacity, linked facilities, time slots with remaining seats and the booking form | Each facility's page, the booking confirmation page |
| Facility detail | `/facilities/<slug>` | Explains one facility and lists all study rooms that have it | Each study room's page |
| About | `/about` | Explains who runs StudieHub and the general quiet-study rules | Study rooms, Contact |
| Contact | `/contact` | Shows campus location and how to reach the coordinators | Home, Study rooms |
| Opening hours | `/opening-hours` | Shows when the study spaces are open | Home, Study rooms |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/rooms/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist (`404`): explains the page was not found and links back to `/` and `/rooms` (**See the study rooms**) |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Study rooms", "About", "Contact", "Opening hours"
- **Footer links:** "About", "Contact", "Privacy", "Opening hours"
- **Why users will understand these words:** We chose "Study rooms" over "Clinics" because students immediately look for a study room when reserving a quiet desk or group room. Keeping the menu to five short links keeps it clear on both laptop and phone screens.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Book a time slot in an available study room (transactional)

1. On the Home page (`/`), the user chooses **Study rooms** in the menu (or clicks the **Study rooms** button).
2. The Study rooms list (`/rooms`) shows the available rooms. The user can optionally filter by facility and then opens a room.
3. The study room page (`/rooms/<slug>`) shows the room's details, linked facilities, available time slots and the booking form.
4. The user selects an open time slot, fills in a made-up name, a test e-mail address, an optional group size (**How many people (optional)**) and an optional note, and clicks the submit button to book.
5. The booking is saved in `/admin` under **Bookings** (for example with the team code in the name), and the user sees a confirmation message.

**Task 2:** Check study room details and facilities before booking (informational)

1. On the Home page (`/`), the user chooses **Study rooms** in the menu.
<<<<<<< Updated upstream
2. The user opens a study room (`/rooms/<slug>`).
3. On the study room page, the user reads the schedule, summary, capacity and linked facilities, and can click a facility link to see which other study rooms have that same facility.
4. The user now knows whether the room matches their needs before deciding to book.
=======
2. The Study rooms list (`/study-rooms`) shows the available rooms. The user opens a room.
3. The study room page (`/study-rooms/<slug>`) shows the time slots with their remaining seat counts. A full slot says **Full** and cannot be chosen.
4. The user selects an open time slot, fills in a made-up name, a test e-mail address and an optional note, and clicks the submit button to book.
5. The confirmation page (`/study-rooms/<slug>/booked`) opens and says the booking is saved (with a notice that this is a practice project using made-up details), and the remaining seat count decreases by 1.
**Task 2:** Check study room details and facilities before booking (informational)


1. On the Home page (`/`), the user chooses **Study rooms** (or **Facilities**) in the menu.
2. The user opens a study room (`/study-rooms/<slug>`), or opens a facility (`/facilities/<slug>`) and clicks a study room listed there.
3. On the study room page, the user reads the location, opening hours, linked facilities, quiet-study rules and "What to bring" list.
4. The user now knows where the room is, when it is open, what equipment is available and what rules apply before booking.
>>>>>>> Stashed changes
