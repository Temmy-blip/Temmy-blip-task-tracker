# Task Tracker Redesign (week-2)

## Overview

The starter app used Times New Roman, default buttons, a fixed 900px table and inline styles. My group agreed on one new design (layout, colours, fonts and spacing) and each of us built it in our own repo. After that I made some changes of my own to improve it. They are listed below.

## What I changed and why

### Layout
- Moved all inline styles from `App.jsx` into `App.css`, so styling is separate from logic.
- Added summary cards (Total, Pending, Completed) above the form. They count all tasks, so they stay the same when a filter is selected. They replace the old "left" text. The numbers are large and bold so the totals can be read at a glance.
- Kept the add form on one row (task, priority, due date, Add button) and made the task input flexible instead of a fixed 300px.
- Turned the filter buttons into pills with a highlighted active filter.
- Kept the table, but removed the Done checkbox and added a Status column (Pending or Completed badge).
- Actions are icon-only, each with a tooltip and an accessible label: a pencil for Edit, a bin for Delete, and a circle for Complete and Reopen. The circle is empty for a pending task and becomes a green filled circle with a tick when the task is done, so the icon shows the task's state.
- Completed rows are greyed out instead of struck through.
- Edit mode shows an input in the Task cell, with Save and Cancel buttons in the Actions column.
- Delete asks "Delete? Yes / No" on a light red row, so a task can't be removed by accident.
- The page fits the screen. The title, cards, form and filters stay in place, and only the table area scrolls when there are many tasks, with the header row pinned. The content column is centred and up to 1600px wide.

### Colours
Defined as CSS variables at the top of `App.css`:
- Page background `#f8fafc`, table and inputs `#ffffff`, text `#1e293b`, borders `#e2e8f0`
- One accent colour, dark navy `#0f172a`, for the Add button, active filter, Save button and focused inputs
- Table header: background `#e2e8f0` with dark navy text, so it does not look like a greyed-out completed row
- Total card: light slate tint (`#f1f5f9`, border `#cbd5e1`) to match the navy accent
- Pending card `#fffbeb` and Completed card `#f0fdf4`, matching their badges
- Priority text: high `#dc2626`, medium `#d97706`, low `#16a34a`
- Pending badge `#fef3c7` / `#92400e`, Completed badge `#dcfce7` / `#166534`
- Completed rows `#94a3b8` text on `#f8fafc`, edit row `#f1f5f9`, delete confirmation row `#fef2f2`

Red, amber and green are only used for priority and status, so each colour has one meaning.

### Fonts
- Inter, with `system-ui, sans-serif` as a fallback. Weights 400 and 500, and 700 for the summary card numbers.
- Title 20px, summary numbers 32px bold, card labels 14px, table and form text 14px.

### Spacing
- Page padding 16px, gaps between sections 14px, gaps between fields 6 to 8px, table cell padding 10px, summary card padding 14px 20px.
- Border radius 12px on cards and the table, 8px on inputs and buttons, fully rounded on filters and badges.

## AI tools and prompts

Tool used: Claude (claude.ai).

Prompts I used (in order):
1. Asked for new design ideas for the starter app covering layout, colours, fonts and spacing. It gave me three options (clean and minimal, dark mode, warm and friendly).
2. Asked to see what each option looks like, then asked for the same options using a table instead of cards.
3. Asked to remove the checkbox and strikethrough, grey out completed rows and add a status.
4. Asked for summary cards showing the number of completed and pending tasks.
5. Asked for the add form to include priority and due date, with a narrower task input.
6. Asked what Edit and Delete should look like, and asked for a plainer header with no blue band.
7. Asked for a message to send my group with the exact values (hex codes, fonts, spacing).
8. Asked for the full `App.css` and `App.jsx` for the agreed design.
9. Asked for a commit plan, and for help fixing git mistakes (a stray character in a commit command, and extra files added to a commit).
10. Asked for the summary cards to be bigger and bolder.
11. Asked for icon-only actions, then for a better icon for Complete and Reopen. I chose the circle that fills with a green tick.
12. Asked to change the accent colour from indigo, and chose dark navy. This also changed the Total card and the table header.
13. Asked for the page to fit the screen without the whole page scrolling.

## How I checked the AI's code

After every change I ran the app and tested:
- I added a task with a priority and a due date, and it appeared in the table and the cards updated.
- I edited a task title, pressed Save, refreshed the page, and the new title was still there.
- I completed a task: the row greyed out, the badge changed to Completed and the icon turned into a green tick. I reopened it and it went back to Pending.
- I deleted a task. Clicking No kept it, and clicking Yes removed it and updated the cards.
- I clicked All, Active and Done, and the summary cards kept the same numbers.
- I opened the browser console (F12) and looked for errors.

I also committed after each working change, so the git history shows each step.

## One thing the AI got wrong

The first full `App.css` the AI gave me had a CSS specificity bug. The general `.app button` rule was stronger than `.btn-primary`, so the Add button would not have taken the accent colour. A related bug meant the focus border would not have shown on inputs. The AI noticed this while writing the next stage and fixed it by putting `.app` in front of the button variants and by changing the focus selector. I learned that a more specific CSS selector wins even if it comes earlier in the file.

## Extra improvements

- Summary cards for Total, Pending and Completed.
- Delete confirmation to prevent accidental deletes.
- Status badges and icon tooltips, so meaning doesn't rely on colour alone.
- Visible keyboard focus on buttons and inputs.
- A layout that fits the screen, with only the table scrolling.

## Group agreement

My group agreed on a shared design (layout, colours, fonts and spacing) before building. I then made further changes of my own: bolder cards, icon-only actions, a dark navy accent, and a layout that fits the screen. These are listed above.