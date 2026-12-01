# CodeArena

**CodeArena** is a modern, dark-themed competitive programming and coding practice web platform built with HTML, CSS, and vanilla JavaScript. It combines a real-time coding playground aesthetic with daily algorithmic challenges, live and upcoming timed contests, and structured topic-based practice tracks.

---

## Features

* **Dark-Mode Developer UI:** High-contrast dark navy interface (`#0B0F19` / `#151D30`) paired with electric cyan accents (`#38BDF8`) and semantic difficulty badges.
* **Daily Coding Challenges:** Featured *Challenge of the Day* with target solve times, acceptance rates, XP rewards, and streak tracking.
* **Interactive Filtering & Search:** Filter problems in real time by difficulty (**All**, **Easy**, **Medium**, **Hard**) or search across titles and computer science topics.
* **Live & Upcoming Contests:** Dedicated contest cards displaying live countdowns, registration toggles, participant counts, and maximum XP rewards.
* **Structured Practice Tracks:** Curated learning paths across *Arrays & Hashing*, *Trees & Graphs*, *Dynamic Programming*, and *Async JS & API Design* with visual progress bars.
* **Responsive Multi-Page Navigation:** Clean sticky navigation bar, authentication flow (`Login / Sign Up`), and multi-column footer designed to adapt across desktop and mobile viewports.

---

## Tech Stack

* **HTML5:** Semantic sectioning and accessible form/navigation structure
* **CSS3:** Custom CSS variables, Flexbox, CSS Grid, responsive media queries, and interactive hover/transition states
* **JavaScript (ES6+):** DOM filtering, live search, contest registration state toggles, and dynamic section switching
* **Icons:** Font Awesome 6

---

## Project Structure

```text
code-arena/
├── index.html                 # Main landing page & hero compiler preview
├── style.css                  # Core design system, navbar, hero, and footer styles
├── challenges.html            # Daily Coding Challenges directory
├── challenges.css             # Styling for daily challenges, filters, and cards
├── contests-practice.html     # Coding Contests & Structured Practice tracks
├── contests-practice.css      # Styling for contest cards, topic filters, and progress bars
├── login.html                 # User Login / Sign Up page
└── README.md                  # Project documentation
