# Classroom Demo Script - FixIt AI

Target time: 4-5 minutes.

1. **State the goal (20 sec):** FixIt AI helps a user take one safe technical check at a time. The midterm had a single Gemini response; the final adds specialist handoffs and a bounded review loop.
2. **Normal task (60 sec):** Ask: "My Wi-Fi connects but there is no internet." Show the retrieved knowledge record, Diagnostician, Planner, Safety Reviewer, Critic, final response, and the stop reason.
3. **Feedback loop (45 sec):** Reply with the observed result. Explain that the assistant uses that observation as context for the next turn.
4. **Revision example (45 sec):** In the scripted test run, show a Critic gap and one Revision Agent handoff. Point out that the coordinator stops after one revision.
5. **Recovery examples (60 sec):** Show invalid input returns HTTP 400, an unknown issue requests clarification, and a smoke/sparks issue stops routine troubleshooting. Mention the simulated API/tool failure tests.
6. **Evidence (45 sec):** Show the 13 passing Node tests and the sanitized trace artifact. State that model-role capacity increased from one typical midterm call to at most five distinct final roles. Clarify this is an orchestration metric, not a fivefold accuracy result.
7. **Deployment (30 sec):** Open the updated Vercel URL only after the new deployment succeeds. The prior URL is explicitly marked as the old app and should not be used as evidence for the final backend.

Do not enter passwords, API keys, or personal information during the demonstration.

