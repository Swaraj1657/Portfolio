# The Workshop

Built. Broken. Rebuilt.

Swaraj Pendhare’s illustrated developer portfolio opens in a front-facing workshop. Scroll below the room or use the Portfolio link to find Projects, Experience, Research, Skills, Education, and Contact.

Grab the chair with a mouse or touch and slide it across the front of the room. It settles at a nearby station when you release it. Selecting the project rack, research display, toolbox, notebook, or trophies rolls the chair there and opens that part of the portfolio. **Desk** returns to the workstation, and **Skip movement** finishes the current trip. Click the chair without dragging to turn it.

Click the mug for a coffee break, the phone for contact links, or the monitor for the portfolio chat. The whiteboard shows SkyLock’s upload architecture and still accepts sketches and typed notes. Use **Notes** for the notebook or select any wall note to write on it. Notebook and sticky-note changes stay in the current browser.

Tap the window glass to cycle the sky and the latch to open the sash. Use **Draw** on the whiteboard to sketch or type a note, then **Done** to leave drawing mode. On narrow screens, swipe sideways to see either side of the desk.

## Portfolio and source material

Filter Projects by Spring Boot, Mobile development, AI & ML, or Developer tools. Each case study has its own page and lists the architecture, engineering decisions, repository, and any available demo. The internship dates and certificate summaries come from the supplied PDFs. The portfolio publishes summaries, while the original letters and certificates remain outside the public assets directory.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run typecheck` to check the source and `npm run build` to verify the production build.

## Computer Q&A

The computer streams conversational answers from Groq and displays links to the public facts that support them. Follow-ups use the most recent turns, and **New chat** clears the current conversation. A tab keeps its completed conversation when the computer window closes.

Set `GROQ_API_KEY` in the server’s environment or the git-ignored `.env.local` file. `WORKSHOP_GROQ_MODEL` optionally overrides the default `openai/gpt-oss-20b` model. Use the placeholders in `.env.example` when setting up a checkout. The app sends the question, a short conversation history, and relevant curated public facts to Groq. The original résumé and photo remain off the site, and saved browser notes are kept out of the chat context. The local portfolio lookup remains available without a key and during provider errors. [Groq text generation docs](https://console.groq.com/docs/text-chat)

## Project notes

- [Design specification](docs/DESIGN_SPEC.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Progress and verification](docs/PROGRESS.md)
