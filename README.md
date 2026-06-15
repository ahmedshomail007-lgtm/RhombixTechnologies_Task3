# Book Library Management System

A responsive, state-driven Book Library Management system built as part of the Web Development internship program at Rhombix Technologies. This application delivers a clean, intuitive dashboard interface for tracking personal book collections, categorization rules, and user borrowing transactions.

## Features

* **Persistent State Management:** Utilizes browser `LocalStorage` to persist book collections and borrowing logs across page refreshes.
* **Dynamic Search & Filtering:** Offers real-time, client-side filtering by book title or author alongside strict category dropdown matching.
* **Transaction Feed:** Features an automated, time-stamped transaction ledger capturing all borrow and return operations in sequence.
* **Responsive Grid Interface:** Implements a modern layout structure that dynamically adapts across desktop, tablet, and mobile breakpoints.
* **Pre-populated Mock Database:** Loaded with 13 initial book items spanning multiple fields to facilitate instant review and testing.

## Technologies Used

* **Frontend Architecture:** HTML5 (Semantic Structure)
* **Styling & Layout:** CSS3 (Custom Variables, Flexbox, Grid, Glassmorphic UI Elements)
* **Logic Engine:** Vanilla JavaScript (ES6+, DOM Manipulation, Event Architecture, LocalStorage API)
* **Iconography:** FontAwesome v6.4.0
* **Typography:** Plus Jakarta Sans (Google Fonts)

## File Structure

```text
RhombixTechnologies_Tasks/
│
├── index.html          # Semantic layout structure and application views
├── style.css           # Global layout design rules and responsive styles
├── app.js              # State logic handlers, filter criteria, and DOM rendering
└── README.md           # Project documentation and setup guidelines