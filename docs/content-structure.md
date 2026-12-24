# Content and structure
 
Written by Jana (content model and data), with Keanu (informational and transactional tasks) and Senne (research and testing and design and accessibility) — Team 28.
 
What content our site holds and how it is organised. It is read by everyone who adds a page or a field, so the site keeps one structure.
 
The collection our transactional task saves into is also named in `src/course-check.config.ts`, with the text field that names a record: the course's checks read them there.
 
## Content inventory
 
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
 
- **The words in our main menu:** "Home", "Study rooms", "About", "Contact", "Opening hours"

- **Footer links:** "About", "Contact", "Privacy", "Opening hours"

- **Why users will understand these words:** We chose "Study rooms" over "Clinics" because students immediately look for a study room when reserving a quiet desk or group room. Keeping the menu to five short links keeps it clear on both laptop and phone screens.
 
## Each user task, step by step
 
**Task 1:** Book a time slot in an available study room (transactional)
 
1. On the Home page (`/`), the user chooses **Study rooms** in the menu (or clicks the **Study rooms** button).

2. The Study rooms list (`/rooms`) shows the available rooms. The user can optionally filter by facility and then opens a room.

3. The study room page (`/rooms/<slug>`) shows the room's details, linked facilities, available time slots and the booking form.

4. The user selects an open time slot, fills in a made-up name, a test e-mail address, an optional group size (**How many people (optional)**) and an optional note, and clicks the submit button to book.

5. The booking is saved in `/admin` under **Bookings** (for example with the team code in the name), and the user sees a confirmation message.
 
**Task 2:** Check study room details and facilities before booking (informational)
 
1. On the Home page (`/`), the user chooses **Study rooms** in the menu.

2. The user opens a study room (`/rooms/<slug>`).

3. On the study room page, the user reads the schedule, summary, capacity and linked facilities, and can click a facility link to see which other study rooms have that same facility.

4. The user now knows whether the room matches their needs before deciding to book.

 