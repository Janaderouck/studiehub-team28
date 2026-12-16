# Requirements
Written by Senne (research and testing and design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.
What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A student can reserve one seat in an available study room time slot using a name and a test e-mail address, and sees a confirmation that the booking is saved. | Booking a study room slot (transactional task, led by Keanu). Sam: "I want to be sure I have a quiet desk before I walk across campus." Staff need to know in advance how many students are coming in each slot. Evidence: to collect by asking five students who study on campus during exam periods. | On the study room page of the live site, open a room, pick an open time slot, fill in a made-up name and test e-mail address, and submit: the confirmation says the booking is saved, and the booking is listed in `/admin`. | not yet: not built | 
| R2 | A time slot with no places left cannot be booked, and the page clearly shows which other time slots still have room. | Staff's need to keep every study room calm and within its fixed capacity (transactional task, led by Keanu). Evidence: to collect by asking the coordinator how often students try to enter a full room without a seat. | On the study room page, book all remaining seats in one time slot, then try one more booking for that same slot: the extra booking is refused with a clear message, nothing is saved, and the page shows which other slots still have places left. | not yet: not built | 
| R3 | Before booking, a student can find the study room's location, opening hours and available facilities (such as quietness level, power outlets or monitors). | Finding the right study space (informational task, led by Keanu). Sam: "I want to know where the room is and what equipment is there before I reserve a slot." Evidence: to collect in the same five student conversations. | A person who has not seen the site starts on the home page and finds the address, opening hours and facilities of a study room without help. | not yet: not built | 
| R4 | Before arriving, a student can read the quiet-study rules and what to bring. | StudieHub needs students to arrive prepared and follow the quiet policy so other students are not disturbed (informational task, led by Keanu). Evidence: to collect by asking the coordinator which rules are most often missed on arrival. | A coordinator updates the rules or "What to bring" text in `/admin`, then opens the study room page on the live site: the page shows the updated list. | not yet: not built | 
| R5 | A student can complete a booking using only the keyboard, always seeing which field or button has focus, and every form field keeps a visible label. | Accessibility: every student, including keyboard-only users, must be able to reserve a seat independently (checked by Senne, design and accessibility). | On the study room page, complete a booking using only `Tab`, `Shift+Tab`, `Enter` and arrow keys: focus is always clearly visible, and every input shows its label even after typing in it. | not yet: not built | 
| R6 | A student can read how booking details are handled before submitting, and only a name and test e-mail address are required to reserve a seat. | Privacy: students should not have to share unnecessary personal data or create an account to book a study desk. | Open `/privacy`and the study room booking form on the live site: `/privacy` explains what booking data is stored and why, and the form asks for nothing beyond name and e-mail address. | not yet: not built | 
| R7 | A student can find an open study room and submit a booking in at most two page loads from the home page, with pages loading without broken assets or layout shifts. | Speed: students between classes need to check availability and claim a desk quickly on mobile or laptop. | Start on the home page of the live site on a mobile-width screen, navigate to a study room and submit a booking: the flow takes at most two page transitions and all visible content loads cleanly without errors. | not yet: not built |
