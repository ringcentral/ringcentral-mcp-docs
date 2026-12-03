---
name: meeting-recap
description: Finds a past RingCentral meeting and recaps it from its summary, Live Transcript, or main-room chat, then fetches the recording if asked. Use when the user asks to recap, summarize, or pull action items from a meeting, or asks whether a meeting was recorded or has a transcript. Not for phone calls or voicemail, and not for scheduling meetings.
---

<!-- --8<-- [start:body] -->
# Meeting Recap

## Goal

Help the user recap a past RingCentral meeting: who was there, what was decided, what needs doing,
and what is still open. Work from the content the tools return. This is read-only, and it never
schedules, edits, or deletes anything.

## Trigger examples

- "Recap my last meeting."
- "What were the action items from the platform sync yesterday?"
- "Summarize the meeting I had with Sam on Tuesday."
- "Did my 2pm get recorded?"
- "Pull the chat from the roadmap review. Did anyone share a link?"

## Scope boundary

- RingCentral meetings only. Phone calls and voicemail are separate (use the RingEX Phone skills
  such as `call-recap`), and Team Chat posts are separate (use `read-team-chat`).
- Past meetings only. This skill can't schedule a meeting or send invitations.
- Only the user's own accessible meetings. Don't try to reach meetings the user wasn't part of.

## Workflow

1. **Find the meeting.** Call `search_meeting_history`. It requires both `dateFrom` and `dateTo`,
   so pick a narrow window from what the user said ("yesterday", "last week"). If they gave no
   timeframe, use the last 7 days and say so. Add `text` when they named a topic or person. Never
   pull a wide window just to be safe.

2. **Choose one meeting.** If one meeting matches, confirm it and move on. If several match, list
   them (title, date and time, whether it has a recording or notes) and ask which one. If nothing
   matches, say so and offer a wider window. Don't guess at a meeting.

3. **Check what exists.** Call `get_meeting_summary` with the chosen `meetingId`. It returns the
   embedded summary, participant context, and which artifacts (transcript, chat, recording) are
   available. This is the cheapest check, so do it before fetching anything heavier.

4. **Fetch more only if it's needed.**
   - If the summary answers the question, stop here.
   - For detail, decisions, or action items that the summary lacks, call `get_meeting_transcript`
     (only if the summary says a transcript exists). The default is 20,000 characters. For a long
     meeting, ask for up to 50,000 with `maxCharacters`, and tell the user if the text was cut off.
   - If the user asks about links, files, or what people typed, call `get_meeting_chat`. It returns
     main-room chat only, not breakout rooms or direct messages.
   - If a meeting requires a passcode, ask the user for it. Never guess one.

5. **Write the recap.** Use only what the tools returned:
   - **Gist:** one sentence.
   - **Decisions:** what was agreed.
   - **Action items:** the task, and the owner if the content names one.
   - **Open questions:** anything left unresolved.
   Leave out any section that has nothing in it, and don't pad it.

6. **Get the recording (only if asked).** Call `get_meeting_recording` with the `meetingId`. It
   returns one recording per call as a binary resource, up to 8 MiB. If the meeting has more than
   one recording, tell the user and fetch one `recordingId` at a time. A recording that is larger
   than the cap is cut off, so say so rather than implying it is complete.

7. **Offer a next step.** Offer to turn action items into Team Chat tasks (`manage-tasks`) or to
   draft a recap post (`post-to-chat`).

## Guidance

- Never claim a summary, transcript, chat, or recording exists unless `get_meeting_summary` or a
  fetch showed it. Artifacts only exist when the feature was on for that meeting.
- Say plainly when something is missing, for example "This meeting has no transcript, so I can only
  share the summary."
- Don't paste long transcripts into the reply. Summarize, and offer more detail.
- Attribute action items to a person only when the content does.
- Times are the user's own. State the date, start time, and time zone clearly.
<!-- --8<-- [end:body] -->
