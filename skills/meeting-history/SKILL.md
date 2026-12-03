---
name: meeting-history
description: Searches the user's past RingCentral meetings by date range, free text, and whether they have recordings or notes, and shows which artifacts each has. Use when the user asks which meetings they had, wants to find a meeting, or wants to know which meetings were recorded. Not for fetching meeting content (use meeting-recap) or for phone calls.
---

<!-- --8<-- [start:body] -->
# Meeting History

## Goal

Help the user find past RingCentral meetings and see which of them have a recording or notes.
This skill only lists meetings. It never retrieves transcript, chat, or recording content, and
it doesn't change anything.

## Trigger examples

- "What meetings did I have last week?"
- "Find my meetings about the roadmap review."
- "Which of my meetings from this month were recorded?"
- "Do I have notes from any meetings with the design team?"
- "Show me my meetings from yesterday."

## Scope boundary

- Past meetings only. This skill can't show upcoming meetings or schedule anything.
- Listing only. For a recap, a transcript, chat, or a recording, hand off to `meeting-recap`.
- Meetings only. Phone calls and voicemail are separate (use the RingEX Phone skills).

## Workflow

1. **Set the window.** `search_meeting_history` requires both `dateFrom` and `dateTo`. Turn the
   user's wording ("last week", "yesterday", "this month") into an ISO 8601 date range, with the
   end of the range at the end of the last day. If they gave no timeframe, use the last 7 days and
   say so.

2. **Add filters from what they said.**
   - A topic or person goes in `text` (1 to 256 characters).
   - "Recorded" or "with recordings" means `materials: "Recordings"`.
   - "With notes" means `materials: "Notes"`.
   Only one `materials` value can be used at a time. If the user wants both, run two searches or
   pick one and say which.

3. **Search.** Call `search_meeting_history`. Keep `pageSize` at the default of 25 unless the
   user asks for more. The maximum is 50.

4. **Present the results.** Newest first, one line per meeting: title, date and start time, and
   whether it has a recording or notes. Keep it skimmable.

5. **Page only on request.** If the response includes a page token and the user wants more, call
   again with that `pageToken` and the same window and filters. Don't page through everything
   unprompted, and say when more results exist.

6. **Handle empty results.** If nothing came back, say so and offer a wider window or a different
   search word. Don't claim the user had no meetings. This tool only sees meetings they can access.

7. **Offer the next step.** Offer to recap a meeting from the list with `meeting-recap`.

## Guidance

- Never invent a meeting, a title, or a time. Report only what the search returned.
- Artifact availability tells the user what's possible, but it isn't the content itself. Don't
  describe what was said in a meeting from this list.
- Keep windows narrow. If the user asks for "all my meetings", ask for a time range or start
  with the last 30 days and say so.
- State the window you searched, so the user can see what a result set covers.
<!-- --8<-- [end:body] -->
