# Security and privacy
> What stays with you, what leaves, and what to check before you invite people.

{{entdata}}

## What stays on your server
- Chats, projects, files, skills and settings.
- A searchable copy of every source you connect.
- Keys and sign-ins for connected apps.

Opalink’s own store holds things like departments and project pages. It never holds passwords or keys.

## What leaves
| When | What goes, and where |
|---|---|
| Someone asks a question | The question, and the matching parts of your documents, go to the AI model you chose |
| Web search is used | The search words go to your search service |
| An app is used | What the action needs goes to that app |
| Tracing is on | Questions and answers go to the tracing service you chose |

To keep questions inside, use a model on your own computers, or one in a cloud your company already approves. See [AI models](#entmodels).

## Access
Every request carries the signed-in person’s own access. Opalink checks it on the server, not just on the screen.

| Rule | Does it limit what someone can find? |
|---|---|
| Who can find it, on each source | Yes |
| Project roles | Yes, for that project |
| Agent sharing | Yes, for that agent |
| Departments | No. They organise, and nothing more |

## Signing in
{{shot:security|The Security page, with password sign-in, allowed email addresses and password rules|Limit sign-ups to your own email addresses first.}}

- Limit accounts to your company’s email addresses.
- Ask for longer passwords, with a number or a symbol.
- Choose whether only admins can see the full list of people.

Single sign-on can be set up with Google, OIDC or SAML. For now it works only on the engine’s own sign-in page, not on Opalink’s. Use passwords until that changes.

## Private network addresses
Opalink can block web addresses inside your network, so a question can’t be used to reach your internal systems. Keep “Check every address” unless you connect something of your own in there.

## Tracing
Tracing sends the steps behind each answer to a service that helps developers find problems. It includes questions and answers. Leave it off unless you need it, and tell your people if you turn it on.

## Not ready yet
| Part | Where it’s up to |
|---|---|
| Invited people making their own account on Opalink’s page | Not built. Only the first account can be made there |
| Single sign-on on Opalink’s own page | Not built |
| Service keys, for scripts without a person | Shown, but not on this plan |
| Hard spending limits | Not on this plan |
| Viewing and exporting other people’s chat history | Not on this plan |
| Adding and removing people from your company directory | Not on this plan |

## Before you invite people
1. The address starts with `https`.
2. You made the first account yourself, before sharing the address.
3. Sign-ups are limited to your email addresses.
4. You’ve asked, as someone who isn’t an admin, for a document they shouldn’t see. It didn’t come up.
5. Every app that can send or change things is set to Ask first.
6. There’s a copy of the server’s data somewhere else, and you’ve tried bringing it back.
