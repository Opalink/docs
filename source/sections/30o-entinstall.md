# Install and update
> Put Opalink Enterprise on a computer or a server with one command.

## What you need
| | |
|---|---|
| Computer | About 16 GB of memory, with at least 8 GB given to Docker |
| Docker Desktop | Installed and open |
| GitHub command line tool | Installed, and signed in |
| Access | Your GitHub account invited to Opalink’s private code |
| An AI key | From the provider you’ve chosen |

The installer has been tested on one Apple silicon Mac, with a stand-in for the engine. A fresh full install, Windows and Linux haven’t been tested yet.

## Let Claude do it
If you use {{app:claude|Claude}} on your computer with a paid plan, it can do the set-up with you.

1. Download the project from GitHub and unzip it.
2. In the Claude app, open Claude Code and choose Local.
3. Open the project’s folder, then type this.

```text Say this to Claude
set this up
```

It checks what’s missing, installs it, and tells you when it needs you.

## Do it by hand
Sign in to GitHub once.

```sh Sign in to GitHub
gh auth login
```

Then download Opalink and start the installer.

```sh Install
gh repo clone Opalink/opalink-enterprise && opalink-enterprise/install.sh
```

The first run downloads several gigabytes, so it can take a while. It asks how answers should be paid for.

| Choice | When to use it |
|---|---|
| Your own Claude plan | Only for you, trying it on your own computer |
| An API key | For a client, a team, or anyone but you |

When it finishes, open Opalink and make the first account. That account runs Opalink.

```text Address on your own computer
http://localhost:3200
```

## On a client’s server
Tell it the address people will use.

```sh Install on a server
OPALINK_URL=https://opalink.example.com opalink-enterprise/install.sh --ai key
```

Opalink listens on port 3200 of that server only. Put a web server with HTTPS in front of it, and point the address at that.

Make the first account before you share the address. Then add the AI key in the admin panel, under [AI models](#entmodels).

Give each client their own server. Never put two companies on one.

## Update
Run the installer again. It keeps your data.

```sh Update
opalink-enterprise/install.sh
```

Copy the server’s data first, and update when nobody’s working. Threads and answers in progress stop when it restarts.

## If port 3200 is taken
Choose another the first time you install.

```sh Use another port
OPALINK_URL=http://localhost:3201 opalink-enterprise/install.sh
```

## If the installer stops
Read the last line. It says what’s wrong and what to do. Fix that, then run the same command again. It carries on from where it was.

More in [Fix a problem](#enthelp).
