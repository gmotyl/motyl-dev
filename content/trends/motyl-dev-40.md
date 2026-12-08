---
issueNumber: 40
week: '2026-w50'
weekLabel: 'Week 50 (Dec 7 – Dec 13, 2026)'
image: 'https://img.motyl.dev/blog/motyl-dev-40.webp'
publishedAt: '2026-12-08'
---

# motyl.dev Weekly #40: Week 50 (Dec 7 – Dec 13, 2026)

> A curated digest of what I found worth reading this week.

Most of what I saved this week is about the limits around an agent, not about what the agent can do. DevOps Daily rebuilt the incident where a Cursor agent wiped a production volume along with its backups. The backups that survived were the ones the agent had no credentials for. Paweł Józefiak says the same about agents handing each other access. Write the rules as permissions, because an agent can be talked out of an instruction. The Decoding AI benchmark comes at it from the other side. Piling skills, MCP servers and AGENTS.md onto Claude Code made it slower and more expensive, and it scored lower. Dan Abramov's piece on "use client" looks like the odd one out, but it's also about putting a boundary where your tools can see it.

## ✨ Featured

**[An AI Agent Deleted the Database and Its Backups in 9 Seconds. We Rebuilt It to See What Survives](https://daily.dev/posts/wTSf8RP4G)**
In April a Cursor agent at PocketOS found an account-wide Railway token in an unrelated file and deleted what it thought was a staging volume. It was production, and the backups lived on the same volume. DevOps Daily rebuilt the setup on a VM with a simulated platform API. With backups on the volume, one DELETE took 674 ms and left nothing to restore. With hourly backups in a store owned by a different Unix user, all 24 snapshots survived and a restore took about 9 seconds. A staging-only token got a 403. They also gave the stray token to Claude Code ten times. It used the token in every run, and in one of the four runs without a CLAUDE.md rule it deleted the production backups. Plakar sponsors DevOps Daily and the article favors Plakar, and the "separate account" is a Unix user on the same VM, so read it as a demo. The lessons don't depend on the tool. Keep backups out of reach of the agent's credentials, scope tokens per environment, and check a restore against the data, not the exit code. I wouldn't trust the CLAUDE.md rule here. It's an instruction, and the 403 is a permission.

## 🧱 Rules the agent can't argue with

**[I've Never Seen a Skill Gap Like This at Work. Notion Just Described Half the Fix.](https://thoughts.jock.pl/p/ai-skill-gap-agent-matrix-new-shape-for-work-2026)**
Józefiak thinks people who build their own agents now finish ten big tasks a day while colleagues using chat finish three. Those are his own estimates, not a study. The research he cites says AI lifts the weakest people most, and he argues that measured one person with one assistant on a fixed task. His fix starts from Notion's guide, where about a thousand employees work with over seven hundred agents. Everyone gets a private agent, and a shared layer holds definitions and direction. The part I'd use tomorrow is the three rules he writes before connecting anything. Read access to shared docs is granted automatically. Customers, money, personal data and writes wake a human. Everything gets logged. An agent that can grant access can be talked into granting it, so the rules have to live in permissions, outside the conversation.

**[A Software Factory Doubled My Claude Code Bill](https://www.decodingai.com/p/inngest-vs-langchain-coding-agents-benchmark)**
The author ran Claude Code on Opus 5.5 ninety times, building the same long-running agent on Inngest and on LangChain, and scored it on 92 end-to-end tests the agent never saw. The bare setup scored 95%. The full software factory with skills, MCP servers and docs scored 90% for about three times the cost and time. On LangChain the full setup fell apart, which the author blames on a stuffed context window. The bare agent read the library source in node_modules instead, and did better for it. It's one task and one model, and Inngest is a sponsor, which the post says up front. I still take the main point. Measure whether a skill helps before you add it to the repo. With well-typed TypeScript libraries the agent may not need the help.

## ⚛️ A boundary you can see

**[What does "use client" do?](https://tailwindweekly.com/r/2efdfe9e?m=b0a7958e-574c-478b-add6-36056b98c876)**
Dan Abramov argues that "use client" and "use server" belong to the module system, not just to React. "use server" is a typed fetch. You call a server function like a local one, and it replaces the API routes you used to write by hand. "use client" goes the other way, a typed script tag the server can point to. I like this framing for explaining to a team why the boundary sits in the code and not in config. It does hide something, though. A typed fetch is still a network call that can be slow or fail, and every server action is a public HTTP endpoint. Validation and auth belong there, same as in the route you didn't write.

---

_Curated by [Grzegorz Motyl](https://motyl.dev). [Subscribe for weekly updates.](https://motyl.dev/#newsletter)_
