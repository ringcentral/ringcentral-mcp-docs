---
name: manage-meeting-spaces
description: Creates a reusable RingCentral meeting space and returns its join URL, or deletes a meeting space the user owns after an explicit preview and confirm step. Use when the user asks for a standing meeting link, a new meeting room, or to remove a meeting space. Not for scheduling a meeting on a calendar or sending invitations.
---

<!-- --8<-- [start:body] -->
# Manage Meeting Spaces

## Goal

Help the user create a reusable RingCentral meeting space and get its join link, or delete a
meeting space they own. A meeting space is a standing room with no date or time. It isn't a
calendar event.

## Trigger examples

- "Create a meeting space called Platform API office hours."
- "Give me a standing meeting link for my team."
- "Make a new meeting room and send me the join link."
- "Delete my Platform API office hours meeting space."

## Scope boundary

- A meeting space isn't a scheduled meeting. This skill doesn't add anything to a calendar and
  doesn't send invitations. The user shares the join link themselves.
- Create and delete only. Listing, renaming, or editing spaces isn't supported here.
- Only spaces the user owns. The Personal Meeting ID (PMI) can't be deleted.

## Workflow

### Create a meeting space

1. **Get a name.** If the user gave one, use it (1 to 256 characters). If not, ask once. If they
   don't care, create an unnamed space.

2. **Create it.** Call `create_meeting_space` with the `name`.

3. **Share the result.** Give the join URL clearly, and say it is a reusable space with no date or
   time. Remind the user that nobody has been invited, and that they need to share the link.

### Delete a meeting space

1. **Identify the space.** Deleting needs the space's `bridgeId`, which a RingEX Meetings tool
   returns, such as when the space was created in this conversation. If the user names a space and
   you don't have its `bridgeId`, say so and ask them for it. Never guess an ID.

2. **Preview first.** Call `delete_meeting_space` with `action: "preview"` and the `bridgeId`. This
   deletes nothing. It returns the resolved space and a short-lived `confirmationToken`.

3. **Show it and ask.** Tell the user which space will be deleted, and that this can't be undone.
   Wait for a clear yes. Don't treat silence or a vague reply as approval.

4. **Confirm only after approval.** Call `delete_meeting_space` with `action: "confirm"`, the same
   `bridgeId`, and the `confirmationToken` from the preview. Don't mix preview and confirm fields in
   one call.

5. **Report the result.** If the token has expired, run the preview again and ask again. If the
   tool refuses, for example because it's the PMI or the user doesn't own the space, say that
   plainly and don't try another way around it.

## Guidance

- Never call `confirm` without a `preview` in the same flow and an explicit yes from the user.
- Never reuse a confirmation token for a different space.
- Don't describe a created space as a "scheduled meeting" or say that invitations went out.
- If either tool returns an error, report it plainly and don't retry in a loop.
<!-- --8<-- [end:body] -->
