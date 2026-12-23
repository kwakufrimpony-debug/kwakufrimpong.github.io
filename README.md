# CampusConnect

A responsive front-end prototype for a university friendship website.

## Run it
1. Extract the ZIP file.
2. Open the `CampusConnect` folder in VS Code.
3. Open `index.html` (the login page) in a browser (or use the VS Code Live Server extension).

## Logins
- Student login (only students you approve in the dashboard can log in): full name + index number (starts with `UEB`) + hostel + security code (`UEB` + current year, e.g. `UEB2026`).
- Developer login: open `index.html`, choose the Developer tab. Then use the dashboard to post the daily update, add or edit student profiles with photos, manage student logins and hostels. Change the developer password there after your first login.

## Features in this prototype
- Discover student profile cards
- Search by name, university, bio, or interests
- Interest filters
- Demo connection requests
- Message composer and chat previews
- Profile editing modal
- Campus hangout planner
- Community guidelines
- Responsive layout for desktop and mobile

## Important
Open `index.html` first (it is the login page). All data (logins, photos, updates) is stored in the browser with localStorage, so it is not secure and is not shared between devices. For real use, move login checks and data to a server (for example Firebase or Supabase).

This is a front-end demo. Connections, messages, profiles, and hangout plans are not persisted, and real-time chat/user accounts require a backend, authentication, and database.
