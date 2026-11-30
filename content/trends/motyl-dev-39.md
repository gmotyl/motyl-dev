---
issueNumber: 39
week: '2026-w49'
weekLabel: 'Week 49 (Nov 30 – Dec 6, 2026)'
image: 'https://img.motyl.dev/blog/motyl-dev-39.webp'
publishedAt: '2026-11-30'
---

# motyl.dev Weekly #39: Week 49 (Nov 30 – Dec 6, 2026)

> A curated digest of what I found worth reading this week.

Katelyn Lesse says her team at Anthropic looked closely at maybe a fifth of the code in their Rust rewrite of the Messages API. Most of what I read this week is about what replaces reading the rest. Evil Martians put ten checks in CI, and Kilo says you can't pick a model until you know what an accepted change costs. The other thread is where agents live. One team killed its own assistant because users wanted to bring theirs, and Clay rebuilt its agent so it works the same from Claude Code. Daniel Balcarek asks the question under all of it. If nobody does the slow part anymore, where does the judgment for review come from?

## ✨ Featured

**[How Anthropic builds software in 2026 with Katelyn Lesse](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in)**
Lesse runs platform engineering at Anthropic. Her team moved the Messages API, which every Claude token goes through, from Python to Rust in about five months without a Rust expert. They skipped rigorous review. The old Python API served as the oracle, the new one ran in shadow on real traffic, and they kept going until the responses matched. A Claude classifier on every PR decides whether a human needs to look and how many. The interview came out in the company's first week after its IPO, so it's the flattering version, with nothing on bugs that slipped through the unread 80% or on what the shadow setup cost to build. The pattern still works for any migration. If you have an oracle, you don't need to read every line. Most teams have a monolith with no tests, though, and that's what to fix first.

## 🧪 Checks instead of reading

**[10 anti-AI slop moves for frontend projects going faster than humans can review](https://evilmartians.com/chronicles/ten-anti-ai-slop-moves-for-frontend-projects-going-faster-than-humans-can-review)**
One person with an agent writes ten thousand lines a week, and the agent won't be around when production breaks. The ten checks start with an OpenAPI contract, so a made-up `fullName` field fails to compile. Then come dependency rules whose error messages say where the import belongs, and Stryker mutation testing to find tests that check nothing. I like that they warn against a mutation score threshold, because the agent will start killing mutants instead of testing behavior. They're honest about cost too. For a three-person team still looking for product-market fit, this is too much, and no linter catches a bad abstraction.

**[Backlogs, naming things, and readings!](https://refactoring.fm/p/backlogs-naming-things-and-readings?publication_id=64099&post_id=225613265&isFreemail=true&triedRedirect=true)**
Luca Rossi's issue has three parts, and the one I'd keep is a review benchmark built on real bugs that humans confirmed. The best agent caught 72%, humans about half, and the two together 82%, because they miss different things. I'd want false positives in that table before quoting it to a manager. The other two parts are smaller and still useful. Keep a parking lot for ideas so the backlog only holds what the team committed to, and follow Rands' habit of naming the patterns you see so the team has words for them. Name behaviors, not people.

**[What Does an Accepted AI Code Change Cost?](https://blog.kilo.ai/p/what-does-an-accepted-ai-code-change)**
Token price doesn't tell you which model is cheaper. Kilo counts every attempt, failed ones included, and divides by the changes that passed acceptance criteria you wrote before the first run. In their example, $1.20 for four accepted changes is $0.30 each and $2.40 for twelve is $0.20, so the setup that spends twice as much comes out cheaper. Those numbers illustrate the arithmetic and aren't a benchmark, and with eight tasks one odd ticket can flip the result. I'd use it as an experiment template. Log your own review minutes separately, because that's where the real cost hides.

**[Nostalgia and the AI Productivity Paradox](https://dev.to/gramli/nostalgia-and-the-ai-productivity-paradox-4f33)**
Daniel Balcarek uses agents every day and compares it to letting someone else level your World of Warcraft character. You get the level and never learn the class. It's a personal essay with no data, and he isn't asking to go back. He leaves open the question I care about for teams. If juniors never do the slow part, where do they get the judgment to review what the agent wrote? I'd pick some work to keep doing by hand on purpose.

## 🔌 Bring your own agent

**[Nobody wants your agent. They want theirs, plugged into your stuff](https://daily.dev/posts/dVZA7KLoi)**
A team deleted its own AI project management assistant because nobody used it. Wes Bos put it well. People don't want your agent, they want to use your product with theirs. It's one story and two quotes, not data, and it skips the hard part. An API an agent can call safely needs permissions, rate limits and audit logs, and that can cost more than a chat window. I still agree with the direction. I'd spend on a stable, documented API and a permission model for agents before building another assistant.

**[How Clay Builds GTM Agents, Jeff Barg, Head of AI](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/how_clay_builds_gtm_agents_jeff_barg_head_of_ai)**
Clay's first agent, Sculptor, was a tool loop with a tuned prompt. It added columns well and failed at booking ten qualified meetings, and the LLM-judged evals missed that because they only checked which tools got called. The rebuild is a coding agent running Clay's CLI in a cloud sandbox, and usage now splits about evenly between Clay's agent and customers' own Claude Code. The stack is plain: BullMQ, Postgres, ClickHouse and Snowflake. Barg admits agents still can't read other agents' long traces, so the team writes many skills by hand. The $1,500 figure for qualifying 40 million companies covers tokens only, so treat it as a floor.

**[GitHub - pithings/unkernel](https://github.com/pithings/unkernel)**
Pooya Parsa compiled the Linux kernel to a single WebAssembly module with a full MMU. It boots to a shell in under a second and runs unmodified aarch64 binaries, so Alpine and Debian packages work as they are. I read it as a possible agent sandbox in the browser, the kind Clay runs in the cloud today. The write-up says nothing about browser isolation, networking or memory use, and fork-exit-wait is a microbenchmark. Good numbers for a demo. Check the security model before you build on it.

---

_Curated by [Grzegorz Motyl](https://motyl.dev). [Subscribe for weekly updates.](https://motyl.dev/#newsletter)_
