# SkillPath — Skill Roadmap Generator

A React + Vite learning roadmap app. Users can select a skill path, explore phases and topics, mark topics complete, and track progress. This recreated version stores progress and demo sign-in state in the browser's `localStorage`.

## Run locally

1. Install Node.js (LTS).
2. In this folder, run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL printed by Vite.

## Included

- Responsive dashboard and roadmap view
- Demo sign-up/sign-in flow (client-side only; not secure authentication)
- Roadmaps for Frontend Development, Java DSA, and UI/UX Design
- Expandable phases and checkable topics
- Progress tracking saved in local storage
- Search/filter for available learning paths

## Important implementation note

This is a fast recreation based on the project's described features, **not a recovery of the lost original source code**. Authentication is a front-end demo and progress is saved only in the current browser. For production use, connect a backend/API and database, add real authentication, and validate inputs server-side.
