# The Workshop

Built. Broken. Rebuilt.

Swaraj Pendhare’s illustrated developer portfolio opens in a front-facing workshop. Scroll below the room or use the Portfolio link to find Projects, Experience, Research, Skills, Education, and Contact.

Select a station in the room or use **Move chair** to roll there. **Skip movement** jumps to the current destination. The monitor and **Computer** open the portfolio Q&A at the desk. **Notes** opens the notebook, and selecting a sticky note opens its editor. Notebook and sticky-note changes stay in the current browser.

Tap the window glass to cycle the sky and the latch to open the sash. Use **Draw** on the whiteboard to sketch or type a note, then **Done** to leave drawing mode. On narrow screens, swipe sideways to see either side of the desk.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run typecheck` to check the source and `npm run build` to verify the production build.

## Computer Q&A

Portfolio lookup works with no setup. To enable model-written answers, copy `.env.example` to `.env.local`, add an `OPENAI_API_KEY` and `WORKSHOP_OPENAI_MODEL`, and restart the server. The server sends the visitor’s question and relevant public portfolio facts to the model. It sends neither the original résumé and photo nor browser notes. On a provider error or a busy server, published facts still power the local lookup. [OpenAI Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create/)

## Project notes

- [Design specification](docs/DESIGN_SPEC.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Progress and verification](docs/PROGRESS.md)
