# Fix a problem
> What you might see, why it happens, and what to do about it.

## Signing in
| You see | Try this |
|---|---|
| “That email and password don’t match” | Check the address. An admin can reset your password |
| “Too many tries” | Wait fifteen minutes |
| “Opalink can’t reach its engine” | Tell your admin. The server’s engine isn’t running |
| No admin panel | Your account isn’t an admin. Ask one to change it |

## Answers
| What’s wrong | Try this |
|---|---|
| It missed something you know exists | Check Company knowledge is on. Then ask an admin whether that place is connected, and when it was last read |
| It used an old document | Ask for “the newest version”, or give an agent a cut-off date |
| No sources | It answered from the AI model alone. Ask it to search your documents |
| It stopped partway | Press Try again |
| “Nothing came back” | Ask in a shorter way, or split the question |
| It can’t read a file | Save it as a PDF, or paste the words |
| A file is too big | One file can be up to 32 MB. Split it, or paste the part you need |

## Apps
| What’s wrong | Try this |
|---|---|
| It says Reconnect | The sign-in ran out. Press Reconnect |
| You end up on the wrong page after signing in | An admin needs to fix Opalink’s address on the server. See below |
| It won’t do something | Your company’s rule may be Never. Ask your admin |

## Automations
| What’s wrong | Try this |
|---|---|
| Stays on Starting | The background worker isn’t running. Tell your admin |
| Waiting for you | Open the chat and answer, within 24 hours |
| It paused by itself | An app was disconnected for seven days. Connect it, then turn the automation on |
| “It ran out of time” | Split it into smaller jobs |

## The server
| What’s wrong | Try this |
|---|---|
| The installer says Stopped | Do what its last line says, then run it again |
| Can’t reach the engine | Open Docker Desktop, wait until it’s ready, then run the installer again |
| App sign-ins land on the wrong page | `OPALINK_URL` in the engine’s `slim.env` must match the address people use. Fix it there, then run the installer again |
| Nobody gets an answer | Check the AI key and its credit in [AI models](#entmodels) |
| Port 3200 is taken | [Use another port](#entinstall) |

Service status, under Security in the admin panel, shows whether the engine is ready and how busy it is.

## Common questions
**Does Opalink train AI on our documents?** Opalink doesn’t train a model on them. The AI provider you choose has its own terms, so read those too.

**Can our admins read my chats?** Admins have no page for reading other people’s chats. Whoever runs the server can reach the data on it, so treat it like any work system.

**Can it work without the internet?** Only with a model on your own computers, and with sources and apps inside your network.

**How sure can we be of an answer?** Open its sources. If it matters, check it with a person.

**Can two companies share one Opalink?** No. Each company gets its own.

## Still stuck?
Press your name, then Send feedback. Say what you were doing and what you expected. A picture helps. Cover anything private first.
