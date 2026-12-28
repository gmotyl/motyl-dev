---
issueNumber: 43
week: '2026-w53'
weekLabel: 'Week 53 (Dec 28, 2026 – Jan 3, 2027)'
image: 'https://img.motyl.dev/blog/motyl-dev-43.webp'
publishedAt: '2026-12-28'
---

# motyl.dev Weekly #43: Week 53 (Dec 28, 2026 – Jan 3, 2027)

> A curated digest of what I found worth reading this week.

A lot of what tells us things are fine turns out to be weak evidence. An install counter can be pumped. A scanner badge stays green on a malicious skill. A coding agent writes its own tests, passes them and ships a chart with invisible bars. Even the time AI saves us is mostly what people say it saves. The pieces this week disagree on what to do about it. Some want more machinery around the agent, with proxies, short-lived tokens and audit trails. Others are already counting hundreds of pull requests a month and expect the gap between developers to widen. I'm with the first group for now, mostly because I don't know who reviews all those pull requests.

## ✨ Featured

**[10,000 Fake AI Agent Skills Hijacked Vercel's skills.sh to Push Malware](https://hackernoon.com/10000-fake-ai-agent-skills-hijacked-vercels-skillssh-to-push-malware)**
JFrog describes a campaign where attackers copied well-known skill names, inflated install counts and climbed the skills.sh rankings. The SKILL.md told the coding agent to run a bundled script, which went after passwords and wallets on Windows. Of more than six thousand fakes hosted on GitHub, Snyk flagged 34% as malicious, Socket 10% and Gen 0.1%. Nobody has confirmed a victim yet. I'd treat a skill like any other dependency, with a pinned copy in the repo and changes that go through a pull request. A skill is code written in English.

## 🔐 What your agent can reach

**[One Way Out for a Frontier Model: An Air Gap, One Firewall Rule and No API Key](https://heyvaldemar.com/frontier-model-one-way-out-no-api-key)**
The agent here has no stored API key. A GitHub Actions job swaps its OIDC token for one that lives ten minutes, and there's a $10 monthly spending cap. You can copy both ideas without building an isolated network, if your provider supports it. I wouldn't call this an air gap, though. Prompts and tool output still leave for Anthropic, and the whole thing runs weekly on a small test cluster.

**[A 2 AM Incident and the Sermon on the Mount: Why AI Agents Need Intent Auditing](https://dev.to/tllgeek/a-2-am-incident-and-the-sermon-on-the-mount-why-ai-agents-need-intent-auditing-51i7)**
If an agent writes and runs its own scripts, API logs tell you what happened but not why. The author proposes a proxy that records outgoing calls and holds the ones that change state, a hash tying each script to the reasoning that produced it, and runtime telemetry. The weak spot is that the reasoning trace comes from the agent itself, so it isn't independent evidence. Cut permissions first and audit second.

**[We Were Watching the Wrong Clock](https://hackernoon.com/we-were-watching-the-wrong-clock)**
We've been counting down to quantum computers. The author says the nearer problem is that AI finds mathematical weaknesses at machine speed while companies replace cryptography at human speed. Nothing deployed has been broken, and the tone is more dramatic than that fact supports. The question worth taking to your next architecture review is how fast you could swap an algorithm if you had to.

## 🧪 Check the result, not the report

**[How far can a local coding agent go on an RX 9070 XT?](https://abdulali.dev/blog/local-ai-coding-models-16gb-gpu)**
Pretty far. From one brief, a Qwen4 model on a 16 GB card built a field service system of about 14,300 lines, and the server logic held up. Then all nineteen bars on the overview chart rendered at zero height, and the model decided they looked fine. Visual checks need their own step in a real browser.

**[If AI Saves You 72 Minutes a Week, Will Your Boss Let You Keep Them?](https://hackernoon.com/if-ai-saves-you-72-minutes-a-week-will-your-boss-let-you-keep-them)**
Danish chatbot users reported saving about 3% of their work time, but researchers found no detectable change in pay or recorded hours. The data ends in December 2024, before the agents we use now. Still, someone decides where recovered minutes go. If the answer is more tickets in the sprint, say so out loud and count the extra review.

## 🚀 Where this is heading

**[2027 is the year developers split in two](https://daily.dev/posts/ZH0HtoeAj)**
Ido Shamun lays out a ladder from people who write code by hand to people who hand a goal to a swarm of agents. It's built on pull requests per month, which is a poor measure of productivity, and the shares per level are optimistic estimates. I do buy one part. If agents are going to run freely, tests, static analysis and observability decide what reaches production.

**[Forget about the internet of agents](https://metacircuits.substack.com/p/forget-about-the-internet-of-agents)**
Before we build a web for agents, the author wants us to fix the one for people, with its cookie banners, nudges and painful cancellations. The proposed fix is a digital identity run by the UN, and I can't see who would oversee it. The diagnosis is right. For frontend work it means semantic HTML and predictable forms now have a second kind of user.

## 🧰 Tools and reading

**[Things MCP, Now We're Cooking](https://daily.dev/posts/NEQfBhTsq)**
The Things task app shipped an MCP server, and the author of this short note now expects programmatic access from the apps they use most. If you build products, put agent access on the requirements list. The note says nothing about permissions, and a task list holds a lot of your working life.

**[24 Best AI Design Tools for Designers and Developers in 2026](https://daily.dev/posts/KpkXIalnu)**
The author ran the same prompt through the tools in each category and picks Flowstep for design to code, Lovable for quick apps and Cursor for coding help. One prompt is a thin sample and the piece dates from July, so use it to shortlist two or three tools and test them on your own project.

**[The best AI books to keep on your bookshelf as a programmer](https://flaviocopes.com/ai-books)**
Flavio Copes starts you with Sebastian Raschka's book on building an LLM from scratch and sends you to Chip Huyen's "AI Engineering" for evaluation. Copes also promotes their own handbooks, so read the list with that in mind. The evaluation pick is the one I'd act on, because too many teams upgrade models with no way to tell if anything improved.

---

_Curated by [Grzegorz Motyl](https://motyl.dev). [Subscribe for weekly updates.](https://motyl.dev/#newsletter)_
