# Company knowledge
> Connect the places your work already lives, so answers come from your own documents.

{{shot:connectors|The Connectors page, listing a company drive, SharePoint, Slack channels, uploaded policies and a wiki|Each place shows how many items were read, when, and whether anything went wrong.}}

## Connect a source
1. Open Connectors and press Add a source.
2. Pick where it lives. Opalink lists what you need, and where to find it.
3. Sign in, or paste the key it asks for.
4. Choose what to read, such as certain folders or channels.
5. Name it, choose who can find it, and how often to check for changes.

There are 61 kinds of source. These are some of them.

| Kind | Examples |
|---|---|
| Files | {{app:google-drive|Google Drive}}, {{app:sharepoint|SharePoint}}, {{app:dropbox|Dropbox}}, {{app:box|Box}} |
| Wikis | {{app:confluence|Confluence}}, {{app:notion|Notion}} |
| Messages | {{app:slack|Slack}}, {{app:teams|Teams}}, {{app:gmail|Gmail}} |
| Tickets and tasks | {{app:jira|Jira}}, {{app:asana|Asana}}, {{app:clickup|ClickUp}}, {{app:zendesk|Zendesk}} |
| Sales | {{app:hubspot|HubSpot}}, {{app:salesforce|Salesforce}} |
| Websites and uploads | Any website, or files you upload |

If yours isn’t listed but can save files, upload the files.

## Who can find it
Choose this with care. It decides whose answers can use what’s inside.

| Choice | Who can find it in chat |
|---|---|
| Everyone | Anyone who can sign in |
| Only the account’s owner | The person whose account was connected |
| The same people as in the source | Whoever can open it there, for sources that support this |

> Start with things the whole company may read, such as policies. Leave pay, health and legal files out until you’ve checked who can find them.

## Document sets
{{shot:sets|The Document sets page, with sets for safety documents, tenders and HR policies|Group sources under one name.}}

A document set lets an [agent](#entagents) answer from the sources you choose, and nothing else. “Safety documents” is a good first one.

Changing a set changes every agent that uses it.

## Check it’s working
{{shot:indexing|The Indexing status page, with items in search and a chart of items read|What’s being read now, and what was read lately.}}

Indexing means reading a source so chat can search it. The first read can take hours for a big source.

| You see | What to do |
|---|---|
| Reading | Nothing. Answers get better as it goes |
| Up to date | Nothing |
| Needs attention | Open it to see the reason, often a sign-in that ran out |
| 2 problems | Open it to see which items couldn’t be read |

## Pause, remove, start again
Pausing stops new reading and keeps what’s already there. Deleting a source takes its items out of search. Your files stay where they are.

When someone deletes a file in the source, it leaves search at the next check for deleted items. You can run that check yourself.

## Search settings
These change how everything is read. Most companies never need to touch them.

Changing the search model means reading every source again. That can take a long time, so Opalink asks you to type REBUILD first.
