---
description: Generate newsletter articles from mailbox
allowed-tools: ["mcp__newsletter-ai__*", "Agent", "Task"]
argument-hint: [limit] [pattern]
---

Generate newsletter articles using the newsletter-ai MCP server.

**Arguments:**

- First argument: limit - number of newsletters to process or "all" (default: 1)
- Second argument (optional): pattern - filter by newsletter pattern (e.g., "daily.dev") OR "safe" keyword
- If "safe" is included anywhere in arguments, emails will NOT be deleted (safe mode)

## Hashtags

Newsletters can have default hashtags configured in the newsletter-ai MCP server's config:

```yaml
newsletterPatterns:
  - name: 'daily.dev'
    hashtags: ['#dailydev', '#frontend', '#webdev']
```

When preparing newsletters:

- Default hashtags are copied from newsletter-ai MCP config to `LINKS.yaml`
- You can manually edit hashtags in `LINKS.yaml` before generation
- During article generation, newsletter hashtags are provided to the LLM
- The LLM combines newsletter hashtags with article-specific tags

**Examples:**

- `/generate-news` → Process 1 newsletter
- `/generate-news 5 safe` → Process 5 newsletters, safe mode (no deletion)
- `/generate-news 3 daily.dev` → Process 3 daily.dev newsletters only
- `/generate-news all daily.dev safe` → Process all daily.dev newsletters, safe mode

## Body-Only Newsletters

Body-only is a per-newsletter flag (`bodyOnly`) in the newsletter-ai config, editable in its settings UI. `get_newsletter_links` and `get_newsletters_list` return it for every newsletter. Do not keep or infer your own list.

The newsletter-ai MCP enforces it: `get_newsletter_body` is **refused** for a newsletter that is not `bodyOnly` and has links, until `scrape_article` was tried on **every** one of its links. It is released only when every link was tried and every attempt failed (or there are no links). Scrape all links of a newsletter, not a sample. A refused body means "scrape the links first", never "skip this newsletter" and never "write from titles". No newsletter with links is a titles-only newsletter: the content is behind the links.

For a `bodyOnly: true` newsletter:

1. Skip the article scraping step entirely
2. Go directly to `mcp__newsletter-ai__get_newsletter_body`
3. Use the body content for article generation

**Workflow:**

**IMPORTANT: Track which newsletters are actually processed (either used for article generation OR deemed useless/promotional) to avoid marking all prepared newsletters as processed/deleted**

1. **Parse arguments**

   - Extract limit from first argument (default: 1)
   - Check if "safe" keyword is present in any argument
   - Extract pattern from remaining arguments (if not "safe")

2. **Check mailbox count**

   - Call `mcp__newsletter-ai__get_newsletters_count` with pattern (if provided)
   - Display: "Found X newsletters in mailbox [breakdown by pattern]"
   - If safe mode: Display: "🔒 Safe mode enabled - emails will NOT be deleted"
   - Display: "Processing [limit] newsletter(s)..."

3. **Prepare newsletters**

   - Call `mcp__newsletter-ai__prepare_newsletters` with:
     - limit: number or "all"
     - pattern: optional newsletter filter
     - safeMode: true if "safe" keyword was in arguments
   - This will fetch emails, extract links, clean/enrich them, and write to LINKS.yaml
   - If safeMode=false and newsletter-ai MCP config has autoDelete=true, emails will be deleted after processing

4. **Get newsletters list and config**

   - Call `mcp__newsletter-ai__get_newsletters_list` to see what was prepared
   - Call `mcp__newsletter-ai__get_config` to get newsletter-ai MCP config
   - Call `mcp__newsletter-ai__get_prompt_template` to get PROMPT.md

5. **Dispatch one subagent per newsletter**

   - Group the prepared UIDs by newsletter name (e.g. two HackerNoon mails → one subagent with both UIDs)
   - Start one subagent (the `Agent` / `Task` tool, general-purpose) per newsletter name, **at most 4 at a time**; start the next as one finishes
   - Give each subagent, in its prompt: the newsletter name, its UIDs, the config from step 4 (narratorPersona, outputLanguage), the full prompt template text, the newsletter hashtags, and this file's step 5a brief verbatim
   - A subagent writes and saves its own article. It **never** runs git, never calls `mark_newsletters_as_processed`, `prepare_newsletters` or `get_newsletters_count`
   - Each subagent replies with one line per UID: `{name, uid, file}` or `{name, uid, skipped: <reason>}` (promotional/useless content, or body not available)
   - Display each reply as it lands: "✅ [name] → [file]" or "⏭️ [name] skipped: [reason]"
   - If a subagent fails or replies with nothing usable, leave its UIDs out of step 6 (they come back next run)

5a. **Subagent brief: one newsletter (all its UIDs), automatically:**

   - Display: "Processing newsletter: [name]..."

   **Links first, always:**
   - Call `mcp__newsletter-ai__get_newsletter_links` with the name and each UID
   - If the result has `bodyOnly: true`: skip scraping and go straight to the body (see body fallback below)

   **Standard link extraction (for non-body-only newsletters):**
   - Display: "Scraping X articles..."
   - For each link (in parallel when possible):
     - Call `mcp__newsletter-ai__scrape_article` to get content
     - If scraping fails, attempt **agent-browser fallback** for that link:
       - Display: "⚠️ Scrape failed for [url], trying agent-browser..."
       - Run: `agent-browser open <url> && agent-browser wait --load networkidle && agent-browser get text body`
       - If agent-browser succeeds: use the extracted text as article content, display "✓ agent-browser fallback succeeded for [url]"
       - If agent-browser also fails: log error and skip the link, continue
     - Keep track of successfully scraped articles (via either method)

   **Handle fallback scenario (or body-only mode):**
   - Decide this **per UID**: if ALL links of that UID failed to scrape (including agent-browser fallback) OR it has 0 links OR the newsletter is in body-only mode:
     - If not body-only mode: Display: "⚠️ No articles could be scraped. Attempting to use newsletter body as fallback..."
     - Call `mcp__newsletter-ai__get_newsletter_body` with that UID
     - If the MCP refuses the body because some scrapes succeeded, write from the scraped content you have; if it lists links not yet tried, scrape those first
     - If body is available:
       - Display: "✓ Using newsletter body content"
       - Use the bodyText or bodyHtml as content for article generation
       - Mark this as a "body-based" article (different prompt approach)
       - **IMPORTANT**: Extract any URLs from the newsletter body and add them as proper `**Link:**` entries after each topic section
       - `get_newsletter_body` already resolves click-tracking redirects to real article URLs. Use the URL that sits next to the topic in the body, or match the topic title against `get_newsletter_links` output
       - **NEVER** use a bare homepage (e.g. `https://hackernoon.com`) or an unresolved tracking URL as a `**Link:**`. If no article URL can be found for a topic, drop that topic
     - If body is NOT available:
       - Display: "✗ Newsletter body not available for UID [uid]."
       - Report that UID as `skipped: body not available` and continue with the other UIDs
   - Display: "Generating article content..."
   - **Generate article content** using the prompt template:
     - Replace `{NARRATOR_PERSONA}` with config.narratorPersona
     - Replace `{OUTPUT_LANGUAGE}` with config.outputLanguage
     - If using scraped articles:
       - Replace `{NEWSLETTER_CONTENT}` with formatted articles (title, url, content for each)
     - If using newsletter body (fallback):
       - Replace `{NEWSLETTER_CONTENT}` with the raw newsletter body
       - Adapt the prompt to handle body-based content (extract key topics, summarize sections, etc.)
       - **CRITICAL**: Ensure each topic section ends with a proper `**Link:** [Title](URL)` line extracted from the newsletter body
     - Generate markdown article with frontmatter following PROMPT.md format:
       - Include `---` frontmatter with: title, excerpt, publishedAt, slug, hashtags
       - Include TLDR section
       - Include detailed summary for each article (or sections from body)
       - Include key takeaways
       - Include "Why do I care" commentary (senior frontend dev perspective) — LAST section before the link, per article
       - **Each topic section MUST end with `**Link:** [Title](URL)` line**
       - **IMPORTANT**: Do NOT include any "Co-Authored-By" attribution lines - these scare readers
       - **IMPORTANT**: Do NOT include any "Generated with [Tool Name]" marketing lines - keep it clean and professional
       - **IMPORTANT**: Write like a human from the start — apply these rules during generation:
         - No em dashes (—); use commas or separate sentences instead
         - No "rule of three" (avoid listing exactly three items just to seem thorough)
         - No AI vocabulary: additionally, crucial, delve, highlight, landscape, pivotal, showcase, testament, underscore, vibrant, key (as adjective), foster, enhance
         - No inflated significance: "marks a turning point", "reflects broader trends", "serves as a reminder"
         - No promotional language: groundbreaking, stunning, breathtaking, boasts, nestled, renowned
         - No vague attributions: "experts say", "industry observers note", "some argue"
         - No negative parallelisms: "It's not just X, it's Y"
         - No inline-header bullet lists (**Key:** description) — write in prose instead
         - Vary sentence length: mix short punchy sentences with longer ones
         - Have opinions — react to the content, don't just neutrally report it
         - Use "I" when it fits naturally ("I keep thinking about...", "Here's what gets me...")
         - Be specific: concrete details beat vague claims every time
         - Keep English technical terms and proper nouns in English and in the nominative — never inflect them with an apostrophe (no `Claude'a`, `Cursor'a`, `GPT'ka`); let a Polish noun carry the case ("model Claude", "przy pomocy modelu Claude")
         - Do NOT transliterate or polonise English terms in the text (no "Klod", "Kursor", "czat dżi-pi-ti") — pronunciation is handled by the TTS layer
   - Call `mcp__newsletter-ai__save_article` with the generated content and newsletter name
   - Write **one article per newsletter**, combining the content of all its UIDs
   - **CRITICAL: Track which UIDs contributed to the article**
   - Display: "✅ Saved article to [filepath]"

   **Handle useless/promotional newsletters:**
   - If a newsletter is detected as promotional, sponsored, or contains no substantial content suitable for article generation, report it as skipped with the reason
   - The main agent still marks such newsletters as processed to avoid double processing in future runs

   **Reply** to the main agent with **one line per UID**: `{name, uid, file}` or `{name, uid, skipped: <reason>}`. Do not commit, push or mark anything.

6. **Mark processed newsletters as read/deleted**

   - From the subagent replies, collect the UIDs that were used for article generation
   - Also collect the UIDs reported as skipped for promotional/useless content (not those skipped because the body was unavailable, and not those of failed subagents)
   - Combine both lists to create a comprehensive list of processed newsletter UIDs
   - Call `mcp__newsletter-ai__mark_newsletters_as_processed` with:
     - uids: array of all newsletter UIDs that were processed (both useful and useless newsletters, but not all prepared newsletters)
     - safeMode: true if "safe" keyword was in arguments
   - This marks processed emails as read and optionally deletes them (unless safe mode)
   - Display: "✅ Marked X newsletter(s) as read [and deleted Y]"

7. **Display summary**

   - Show list of all generated articles with file paths
   - **Show processed emails with subjects** (from mark_newsletters_as_processed result):
     - For each processed email, display: subject line (or pattern name if no subject), UID, and deletion status
     - Example format:
       - "📧 [DELETED] 'Your Weekly Newsletter - Nov 14' (UID: 87914)"
       - "📧 [READ ONLY] 'Tech Updates for Today' (UID: 87729)"
     - This helps identify which emails were deleted for potential recovery
   - Confirm save location
   - Display total time taken
   - If safe mode: Display reminder that emails were NOT deleted

8. **Commit and push**

   - Stage new articles: `git add news/`
   - Commit with descriptive message
   - Push to remote

**Important:**

- **Process automatically without user confirmation** - no prompts between steps
- One subagent per newsletter (at most 4 at a time); the main agent only prepares, dispatches, commits, pushes and marks
- Scrape articles in parallel when possible for speed
- Respect the user's specified limit
- Show clear progress indicators for each step
- Handle errors gracefully and continue with remaining newsletters/articles if one fails
- Skip articles that fail to scrape rather than stopping the entire process
- Do NOT mention `{NARRATOR_PERSONA}` or persona name in generated articles
