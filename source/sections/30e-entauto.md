# Automations
> Give Opalink a job and a time. It does it, and leaves the answer in a new chat.

{{entrun}}

{{shot:automations|A list of four automations with their schedule, the apps they use and how the last run went|Each one shows when it runs next, which apps it may use, and how the last run went.}}

## Start from an idea
Scroll down to Ideas to start from. Each one works from your company’s own information.

| Idea | What you get |
|---|---|
| Morning briefing | What changed since yesterday, and what needs you first |
| Inbox triage | Which emails need a reply, and which can wait |
| Meeting prep | A short brief for each meeting today |
| Loose ends | Actions people agreed to that nobody has closed |
| Dates coming up | Renewals, expiries and deadlines in the next 60 days |
| Weekly team update | A first draft of what the team got done |

There are more, and you can filter by department. Admins can add company templates. Each person turns on their own copy.

## Make your own
{{shot:newauto|The form for a new automation, with a name, what it should do and when|Say what to do, then when.}}

1. Give it a name.
2. Write what it should do. Say where to look, what to leave out, and how long the answer should be.
3. Choose when it runs.
4. Switch on the apps it may use.
5. Turn it on, then press Run now to see a real answer.

```text A job that works well
Read yesterday's site diaries and today's calendar.
Tell me what needs me first, what changed overnight,
and which deliveries are due today.
Keep it under 200 words. Link every source.
If you can't find something, say so. Don't guess.
```

Words in [square brackets] become blanks to fill in.

## When it runs
Every weekday, every day, certain days, once a month, every few hours or every few days. A run can start up to five minutes late.

Custom rule takes five parts: minute, hour, day of the month, month and weekday.

```text Custom rules
0 8 1 * *      8 am on the first of each month
30 6 * * 1-5   6:30 am every weekday
0 */4 * * *    every four hours
```

## What it may do
| Choice | What it means |
|---|---|
| Ask me before it changes or sends anything | It stops and waits for your yes |
| Only look, never change or send | It can read, and nothing else |
| Follow the company’s rules | It uses the rules your admin set for that app |

## How a run can end
| You see | What it means |
|---|---|
| Done | The answer is in its chat |
| Waiting for you | It needs a yes. Answer within 24 hours, or before its next run |
| Skipped | The run before it hadn’t finished, or was waiting for you to sign in |
| Failed | Open it to see why, in plain words |

If an app stays disconnected for seven days, the automation pauses itself.

## Before you rely on it
An automation runs as you, with your access. If you lose access to something, so does it.

Runs need a background worker on the server. If runs stay on Starting, ask your admin to check it.
