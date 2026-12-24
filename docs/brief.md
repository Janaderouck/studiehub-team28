# Project brief

Written by Senne (research and testing and design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.

## What the site is for

- **The promise:** StudieHub helps students in Ghent who need a quiet place to focus to reserve a study room slot in advance, so that the staff know how many students are coming and every space stays calm and within capacity.
- **Who runs it:** Three fictional student-service coordinators at StudieHub in Ghent.
- **What it offers:** Quiet study rooms with a fixed seat capacity per time slot, alongside optional peer-tutoring sessions.
- **Real or made up:** Made up

## Its users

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

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- StudieHub is run by three fictional staff members and has no budget for paid software, external SMS services or paid hosting plans this term.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payments | Project rules forbid payments (see Constraints) and study rooms are free for students | StudieHub is ever deployed as a real paid service after the course |
| Student user accounts | Booking with a name and test e-mail is faster and avoids storing personal profiles | Users ask to view, edit or cancel multiple bookings in one personal dashboard |
| Automated SMS or live-chat reminders | Three staff members cannot maintain extra support channels this term | Usability testing shows a high rate of missed bookings |


