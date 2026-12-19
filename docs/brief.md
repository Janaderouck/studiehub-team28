# Project brief

Written by Senne (research and testing and design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.

The short description of your site: who it is for and what it does. Its reader has never seen your

site, so write what a stranger needs to understand it. Keep the brief

to one page; the details belong in `docs/requirements.md`.
 
**How to fill in this file**
 
- Write your own text in the lines and tables under each grey box.

- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO

  counts as not filled in.

- Delete a line or a table row that you do not use.

- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete

  them. In the editor, a box is every line from the one that starts with `<table` to the line

  `</td></tr></table>`: to delete a box, delete all of those lines.
 
In a team, write under the title who wrote this document, by first name or GitHub username.
 
## What the site is for
 
<table width="100%"><tr></tr><tr><td>
 
**Guidance.** Write the promise the site makes as one sentence, in the form given below. The

sentence names no feature and no product. Then describe the organisation or topic the site is about.

Choose a real organisation only if it knows about the project and agrees.
 
**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,

so that the library knows before each event how many people are coming. Millbrook Library is a

made-up city library. It runs author talks, a reading group and story hours for children.
 
</td></tr></table>
 
- **The promise:** StudieHub helps students in Ghent who need a quiet place to focus to reserve a study room slot in advance, so that the staff know how many students are coming and every space stays calm and within capacity.

- **Who runs it:** Three fictional student-service coordinators at StudieHub in Ghent.

- **What it offers:** Quiet study rooms with a fixed seat capacity per time slot, alongside optional peer-tutoring sessions.

- **Real or made up:** Made up
 
## Its users
 
<table width="100%"><tr></tr><tr><td>
 
**Guidance.** Write one row per kind of user. Two or three kinds are enough.
 
A team fills in the two other tables too: two comparable sites that serve similar users, and the

questions the team cannot answer yet. Working alone, you may delete those two tables.
 
**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has

a place. The events coordinator opens the reservations of an event, so that she knows how many chairs

to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to

count them at two events.
 
</td></tr></table>
 
| Kind of user | What they come to do | What they have when it is done |

| --- | --- | --- |

| A bachelor student during exam period | Checks open study rooms and reserves a seat in an afternoon time slot | An honest booking confirmation and a guaranteed desk without walking across campus in vain |

| A peer-tutoring seeker | Finds a study room or session with peer support and books an available slot | A confirmed time slot where a student tutor is available to help |

| A study-space coordinator | Opens the admin dashboard to review today's bookings per room and time slot | An accurate headcount so every room stays within capacity and set-up is ready |
 
| Comparable site (its address) | Date we looked | One thing we learned from it |

| --- | --- | --- |

| UGent Study Spaces (`https://www.ugent.be`) | 16 December 2026 | Showing the address, opening hours and remaining capacity directly on the room overview saves students from clicking through extra pages |

| Ghent Public Library De Krook (`https://stad.gent/nl/de-krook`) | 16 December 2026 | Letting visitors pick an open time slot first and only asking for a name and e-mail afterwards keeps the booking flow fast and clear |
 
| What we do not know yet | How and when we will find out |

| --- | --- |

| Whether students prefer to filter study rooms by quietness level or by power-outlet and monitor facilities first | We will ask participants to complete both tasks during our usability testing (D6) |

| How often students with a reservation fail to show up without cancelling | We will ask the coordinator to log no-shows during a simulated test week and decide if a cancellation link is needed |
 
## The two tasks, ranked
 
<table width="100%"><tr></tr><tr><td>
 
**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each

task as an action, with its type. The four types:

- **Informational:** the user finds and understands something.

- **Transactional:** the user sends something that the site saves, such as a reservation.

- **Application:** the user does ongoing work on information that changes.

- **Platform:** users create content and interact with each other.
 
Your two tasks have different types, and at least one is transactional. For each task, say what users

lose when it fails. Then say in two or three sentences why task 1 must work first.
 
**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an

event that still had a seat, and the user sees an honest confirmation. When it fails, the library

does not know how many people are coming. 2. Find the events of this month that suit you

(informational). Outcome: the user knows the date, the place and the age group of each event. When it

fails, a user can still ask at the library's desk. Reserving must work first, because nothing else

tells the library how many people are coming.
 
</td></tr></table>
 
1. **Task 1 (the primary task):** Reserve a seat in an available study room time slot

   - **Type:** transactional

   - **Outcome:** The reservation is saved for a time slot that still has capacity, the remaining seat count updates, and the student sees an honest confirmation.

   - **When it fails:** No booking is recorded, students arrive at full study rooms without a seat, and staff cannot prevent overcrowding.

2. **Task 2:** Find a study room's location, opening hours, facilities and quiet-study rules

   - **Type:** informational

   - **Outcome:** The student knows where StudieHub is located, when each room is open, what equipment is provided, and what rules apply.

   - **When it fails:** A visitor may bring the wrong equipment or arrive outside opening hours, though they can still ask staff on site or via the contact page.
 
**Why task 1 must work first:** Reserving a seat within room capacity is the core promise of StudieHub; if booking fails, the service cannot guarantee a quiet desk or tell staff how many students are coming, whereas missing room details can still be answered at the entrance.
 
## Constraints
 
<table width="100%"><tr></tr><tr><td>
 
**Guidance.** A constraint must hold whatever is built. The first three lines below are the

project's own limits: keep them. In the last line, add what the organisation can and cannot do, in

people, time and budget. If you have nothing to add, write "None".
 
**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.
 
</td></tr></table>
 
- Test data only: made-up names, e-mail addresses and bookings, never real personal data.

- No payments.

- Free plans only.

- StudieHub is run by three fictional staff members and has no budget for paid software, external SMS services or paid hosting plans this term.
 
## Not in this version
 
<table width="100%"><tr></tr><tr><td>
 
**Guidance.** List what you decided to leave out, so that nobody mistakes it for something

forgotten. Give each item its reason, and the condition under which you would look at it again. Two

or three rows are usual.
 
**Example:** No waiting list for full events: we found no need for one yet. We look at it again if

events are full more than a week before they take place.
 
</td></tr></table>
 
| Left out | Why | We look at it again when |

| --- | --- | --- |

| Online payments | Project rules forbid payments (see Constraints) and study rooms are free for students | StudieHub is ever deployed as a real paid service after the course |

| Student user accounts | Booking with a name and test e-mail is faster and avoids storing personal profiles | Users ask to view, edit or cancel multiple bookings in one personal dashboard |

| Automated SMS or live-chat reminders | Three staff members cannot maintain extra support channels this term | Usability testing shows a high rate of missed bookings |
Universiteit Gent
De UGent is een van de grootste universiteiten in het Nederlandse taalgebied en profileert zich als open, sociaal geëngageerd en pluralistisch.
 
