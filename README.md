# The Workshop

Built. Broken. Rebuilt.

Swaraj Pendhare’s illustrated developer portfolio opens in a front-facing workshop. Scroll below the room or use the Portfolio link to find Projects, Experience, Research, Skills, Education, and Contact.

Grab the chair with a mouse or touch and slide it across the front of the room. It settles at a nearby station when you release it. Selecting the project rack, research display, toolbox, notebook, or trophies rolls the chair there and opens that part of the portfolio. **Desk** returns to the workstation, and **Skip movement** finishes the current trip. Click the chair without dragging to turn it.

Click **Hi!** on the character to meet Swaraj, the mug for a coffee break, the phone for contact links, or the monitor for the portfolio chat. On the chalkboard, choose **Run** to watch bubble sort with the character, **Step** to advance one comparison or swap, or **Shuffle** for a fresh arrangement. Use **Notes** for the notebook or select any wall note to write on it. Notebook and sticky-note changes stay in the current browser.

Tap the window glass to cycle the sky and the latch to open the sash. Use **Draw** on the chalkboard to sketch or type a note, then **Done** to leave drawing mode. On narrow screens, swipe sideways to see either side of the desk.

## Portfolio and source material

Filter Projects by Spring Boot, Mobile development, AI & ML, or Developer tools. Each case study has its own page and lists the architecture, engineering decisions, repository, and any available demo. Experience links to the two Velorithm letters, and Achievements links to the NVIDIA and Oracle Academy certificates. Each link opens an image preview made from the supplied documents.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run typecheck` to check the source and `npm run build` to verify the production build.

## Run with Docker

Build and start the production image from the repository root.

```sh
docker build -t the-workshop:local .
docker run --rm -p 127.0.0.1:3000:3000 the-workshop:local
```

Open `http://localhost:3000`. Add `--env-file .env.local` before the image name to enable Groq with a local key. The image contains the standalone Next.js server, browser assets, and media from `public/`. Docker supplies credentials at runtime.

## Deploy the container to Vercel

1. Import the Git repository into Vercel and use the repository root. The included `vercel.json` selects the **Container** framework preset, and Vercel builds the root Dockerfile.
2. In the project’s environment variables, set `PORT` to `3000` for Production and any Preview deployments you use. Add `GROQ_API_KEY` in the same environments to enable live chat.
3. Deploy the project. Open the URL Vercel provides and try the workshop computer and a project page.

[Vercel Container Runtime documentation](https://vercel.com/docs/functions/runtimes/container)

## Computer Q&A

The computer streams conversational answers from Groq and displays links to the public facts that support them. Follow-ups use the most recent turns, and **New chat** clears the current conversation. A tab keeps its completed conversation when the computer window closes.

Set `GROQ_API_KEY` in the server’s environment or the git-ignored `.env.local` file. `WORKSHOP_GROQ_MODEL` optionally overrides the default `openai/gpt-oss-20b` model. Use the placeholders in `.env.example` when setting up a checkout. The app sends the question, a short conversation history, and relevant curated public facts to Groq. The original résumé and photo remain off the site, and saved browser notes are kept out of the chat context. The local portfolio lookup remains available without a key and during provider errors. [Groq text generation docs](https://console.groq.com/docs/text-chat)

## Project notes

- [Design specification](docs/DESIGN_SPEC.md)
- [Character design](docs/CHARACTER_DESIGN.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Progress and verification](docs/PROGRESS.md)
