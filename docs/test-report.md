# Test report
 
Written by Senne (research and testing, design and accessibility), with Keanu (informational and transactional tasks) and Jana (content model and data) — Team 28.
 
What we learned by watching people use our site. It is read by whoever decides whether the site can go live, and later by whoever improves it.
 
## What was tested, and how
 
- **Task:** "Find a study room with available seats and book one time slot. Use made-up details."

- **Who took part:** One fellow student outside our team, who had never seen StudieHub before.

- **Success:** The participant finds a study room, selects an open time slot, fills in the booking form with made-up details and reaches the confirmation page without help.

- **Version of the site:** The live site on Vercel (`https://studiehub-groupproject.vercel.app`).

- **Device and browser:** A phone and a laptop.

- **Place:** On campus in Ghent.

- **Date of the test:** 17 December 2026
 
## What we saw
 
| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |

| --- | --- | --- | --- |

| 1 | The participant paused at the time slots list before scrolling further to check what to bring and which facilities the room offers. | On a small screen it was not immediately clear whether each slot's capacity refers to seats left or groups, and whether they needed to read the room details and facilities first. | Whether other students would pause in the same spot, since we only watched one participant. |
 
## What we changed, and the retest
 
- **Finding:** 1

- **Fixed or not fixed:** Fixed, so students can see room capacity directly on `/rooms` before opening a room.

- **What we changed:** Added capacity to the study room cards on the `/rooms` overview page.

- **Pull request:** `#10`

- **Retest:** Retest on 19 December 2026 with a second fellow student: they saw the room capacity directly on `/rooms`, opened a study room, selected an available time slot, and completed the booking with made-up details without pausing or asking for help.
 
## The release check
 
- **Device and browser:** A MacBook Air with Safari and browser developer tools set to 390 px phone width.

- **What we found with the keyboard only, and at phone width:** Both user tasks (finding a study room/facility and booking a time slot) were completed using only `Tab`, `Shift + Tab`, `Enter` and arrow keys, with visible focus rings throughout. At 390 px phone width there was no horizontal scrolling, the facility filter and OpenStreetMap embed on `/contact` remained usable, and the booking form fit cleanly on screen.

- **Our decision:** Release with a named follow-up: a test with a screen reader (VoiceOver / TalkBack) on a phone and a check on a slow mobile connection.
 
## Not tested yet
 
| Not tested | What could go wrong because of it |

| --- | --- |

| A screen reader on a phone (VoiceOver / TalkBack) | A student who relies on a screen reader may not hear clearly whether a time slot is full or how many seats are left. |

| Slow mobile internet connection | The booking form might take longer to respond, making users unsure whether their click went through or tempting them to submit twice. |

StudieHub
StudieHub: Quiet study spaces and peer tutoring sessions for students in Ghent.
 
