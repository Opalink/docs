# Integrations and bots
> For admins: add an app once, choose who gets it, and decide what it may do.

## Add an app
| Way | Best for |
|---|---|
| From the directory | Apps that are ready to go, such as {{app:notion|Notion}} and {{app:linear|Linear}} |
| MCP server | Any app whose maker gives you an MCP address |
| Custom API | Your own systems, from an OpenAPI file, a link, or typed in |

MCP is a common way for apps to offer actions to AI. For most directory apps, you press Connect and sign in. That’s all.

## Apps that need a one-off registration
{{app:google|Google Workspace}}, {{app:slack|Slack}}, {{app:hubspot|HubSpot}} and {{app:github|GitHub}} ask each company to register first. An admin does it once:

1. Open the app in the directory. It shows the return address and the permissions you need.
2. Make an app in that company’s own developer console.
3. Copy its client ID and secret into Opalink.

After that, your people just press Connect.

## A custom API, typed in
Give it a name, the web address your API lives at, and one action on each line.

```text One action per line
GET /jobs List every job
GET /jobs/{id} Show one job
POST /jobs/{id}/notes Add a note to a job
```

Then choose how it signs in: no sign-in, one key for the whole team, a key for each person, or a sign-in page.

Opalink refuses private network addresses to start with. You can change that in [Security](#entsecurity).

## Approval rules
{{shot:rules|Approval rules for Slack, with reading set to always allow and sending set to ask first|A rule for every action. These apply in every chat.}}

| Start from a set | What it does |
|---|---|
| Read freely, ask before changes | The best place to start |
| Ask every time | For sensitive apps |
| Look only, never change | For apps people should only read |

New actions means anything the app adds later. Set it to Ask first, so nothing slips in.

## Who gets it
| Choice | What it means |
|---|---|
| Everyone can add it | It shows in Apps, and each person turns it on |
| On for everyone | It’s on, and nobody can turn it off |
| Only people you choose | Nobody else can use it |
| Nobody yet | Kept for later |

## Requests
When someone asks for an app, it shows under Requests. Approving sends your answer. It doesn’t set the app up, so add it and choose who gets it.

## Plugins
A plugin is a ZIP that brings several skills, integrations and hooks at once. Hooks run code on your server, so only add plugins from people you trust. You can check anything your people want to publish first.

Marketplaces, which load plugins from {{app:github|GitHub}}, haven’t been tested with a real repository yet.

## Bots in Slack and Discord
{{app:slack|Slack}} and {{app:discord|Discord}} bots let people ask from the channels they already use. For Slack, make an app in Slack first, then bring its tokens to Channels. You choose which channels it answers in and which agent it uses.

The bots need their own programs running on the server. Opalink can’t see whether they are. “On” means it’s switched on, not that it’s connected. Send it a message to check.
