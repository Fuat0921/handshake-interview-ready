# Handshake Interview Ready

A student looking at an internship may wonder what the technical interview will feel like. Interview Ready puts an optional coding exercise beside the job description so students can try a problem, see where their code fails and decide what to practice next. They can apply at any time.

## Try the prototype

1. Open the Google listing and select **Test My Skills**.
2. Choose a challenge. Run the starter code to see the test feedback, then edit it or load the example solution.
3. Submit and review the results. Example solutions count as assisted and do not contribute to independent scores.
4. Return to the job and try the simulated application.

## Run locally

Use Node.js 22 or 24, npm and Python 3 for the challenge checks. Run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The editor and Python runtime need internet access. No API key or Handshake account is required.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the app, scoring, recommendation and error explanation tests |
| `npm run test:challenges` | Check 50 Python reference solutions against 400 cases |
| `npm run build` | Type-check and build the site in dist |
| `npm run preview` | Preview the production build locally |

## Engineering decisions

React and TypeScript render the job listings and practice workspace. A Web Worker runs Python through Pyodide so the interface can stay responsive and stop a long-running solution. Progress stays in localStorage to let students resume without an account. Clearing browser data removes that progress.

## AI collaboration

I used ChatGPT to plan the feature and draft the development prompt, Antigravity to implement the prototype, and Codex to review the submission, revise this README and run checks.

My rules for agents are to use fictional profiles, keep practice optional, cite interview reports, and run tests before claiming a result. I narrowed the AI proposal for a multi-language editor to Python for this prototype. Pyodide can execute Python in the browser without requiring a separate service for compiling and running submissions.

## Assumptions and limits

- The ten job listings, student profile and application flow are fictional. No employer receives an application or score.
- Practice sets use public reports, similar exercises and role-related examples. Source details appear with challenges. Past reports cannot predict future questions or hiring outcomes.
- Mock interview follow-ups are scripted. Scores describe performance on these exercises only.
- Tests delivered to the browser are inspectable. This is a practice tool, unsuitable for grading real applicants.
