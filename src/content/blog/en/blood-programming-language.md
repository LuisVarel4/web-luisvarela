---
title: "Blood: the new programming language, BloodQL and Blood Browser"
metaTitle: Blood Programming Language, BloodQL and Blood Browser Explained
description: What the Blood programming language is, how its code looks, what BloodQL and Blood Browser do, and why you shouldn't use it in production yet.
date: 2026-12-26
tags: [Blood, programming languages, BloodQL, Blood Browser, systems programming]
topics: [programming]
cover: A glossy orange drop shaped like a planet, with a ring around it, among the stars
---

Blood is a new systems programming language from Anomaly, the team behind the OpenCode coding agent. It launched on December 22, 2026, and four days later [its repository](https://github.com/anomalyco/blood) had more than 13,000 stars on GitHub. People are already using it to build database apps, browsers and games.

It's also **early pre-alpha**, and its own authors say not to use it in production. Here is what it offers, what BloodQL and Blood Browser are, and whether it's worth your time today. This comes from the official documentation and published tests, not from a project of my own.

<figure>
  <video controls playsinline preload="none" width="1600" height="900" poster="/blog/blood-title.webp" aria-label="Red liquid runs through carved stone and fills the word BLOOD while facts about the language appear: launched December 22, 2026; more than 13,700 stars on GitHub in four days; 3.6 million lines of code; 0.2 seconds to check a one-line change; no garbage collector">
    <source src="/blog/blood-title-en.mp4" type="video/mp4" />
    <a href="/blog/blood-title-en.mp4">Watch the video</a>
  </video>
  <figcaption>Blood in numbers, 20 seconds, with sound. Data: <a href="https://github.com/anomalyco/blood">official repository</a>, December 26, 2026.</figcaption>
</figure>

## What Blood is

Blood compiles to native code and WebAssembly, so it competes with Rust, Go, Zig and C++ more than with Python or JavaScript. It's open source under the MIT license, and its compiler is written in Blood.

Four ideas define it:

- **Memory safety without a garbage collector.** Like Rust, it checks who owns each value when you compile. Unlike Rust, it has no syntax for lifetimes: the compiler works them out.
- **Functions say what they touch.** If a function reads files or the clock, its signature says so, and a test can replace that service with a fake one.
- **Fast checks.** It reuses earlier results. The team says a one-line change in its 3.6 million lines takes about 0.2 seconds to check.
- **A lot included.** The same repository has libraries for user interfaces, SQL, HTTP, compression and more.

## What the code looks like

This example is from the [official README](https://github.com/anomalyco/blood#examples):

```rust
fn page_size() -> u64 needs { std.sys.Fs } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? ""
    std.num.parse_u64(text.trim()) ?? 25
}

test "read the page size from a file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "50\n")?
        assert page_size() == 50
    }
}
```

`needs { std.sys.Fs }` means the function uses the file system. `??` gives a value to use if something fails. In the test, `provide` swaps the real disk for one in memory, so you don't need a mocking library or temporary files.

Tests can also look for errors by themselves. This function has a bug:

```rust
fn page_count(rows: u64) -> u64 { rows / 25 }

test "all rows fit on the pages" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```

Blood tries random values, finds that 535 rows fail, and reduces the case to the smallest one: 1 row. The division rounds down, so the last page disappears.

## What BloodQL is

The name suggests a query language, but [BloodQL](https://github.com/UrosNikolic/bloodql) is a **desktop app for working with databases**, like DBeaver or TablePlus. You still write normal SQL. It's a community project written in Blood, not an Anomaly product.

It connects to PostgreSQL, MySQL, SQLite and ClickHouse, on Macs with Apple Silicon and on Linux. Besides browsing and editing tables, it can:

- Turn a query into a chart or a dashboard.
- Explain why a query is slow and, on PostgreSQL, try an index and then undo it.
- Compare two schemas and write the SQL that makes them match.
- Let an AI agent work with your database, asking you before it changes a row.

Its selling point is speed. In [the author's own test](https://github.com/UrosNikolic/bloodql/blob/HEAD/docs/SPEED.md), it opened in 62 ms, against about 2 seconds for Beekeeper Studio and 4.5 for DBeaver. I found no independent test of those numbers.

If you want a query engine instead, look at [blood_sql](https://github.com/pauldix/blood_sql), a separate project that runs SQL on Parquet, CSV and JSON files. It has no release yet.

## What Blood Browser is

[Blood Browser](https://github.com/context-dot-dev/blood-browser) isn't a replacement for Chrome on your computer. It's a **headless browser**: it has no window, and programs use it to open pages, run their JavaScript, take screenshots and extract data. Context.dev, a web crawling company, wrote it from scratch in Blood, without Chromium, and it fits in a 26 MB file.

It works with Playwright, Puppeteer and Selenium scripts, and AI agents can use it through MCP.

Here there is an outside test. [Sulat compared it with headless Chrome](https://news.sulat.com/2026/12/26/blood-browser/), and its author says they are a Context.dev user:

<figure>
  <dl class="bars plate">
    <div>
      <dt>Crawling 933 pages</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:0.296"></i><b>7.06 s</b></dd>
      <dd><span>Chrome</span><i style="--v:1"></i><b>23.83 s</b></dd>
    </div>
    <div>
      <dt>Peak memory in that crawl</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:0.034"></i><b>32 MB</b></dd>
      <dd><span>Chrome</span><i style="--v:1"></i><b>941.5 MB</b></dd>
    </div>
    <div>
      <dt>Heavy JavaScript (Mandelbrot)</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:1"></i><b>250.7 ms</b></dd>
      <dd><span>Chrome</span><i style="--v:0.028"></i><b>7.0 ms</b></dd>
    </div>
  </dl>
  <figcaption>Shorter is better. Each pair has its own scale. Data: Sulat, December 26, 2026.</figcaption>
</figure>

On 26 recorded real sites, Blood Browser was faster on 17 and Chrome on 9.

So it does well with many simple pages and small servers, and badly with heavy scripts. It doesn't play audio or video, and it hasn't had a security audit. Its authors advise against opening pages you don't trust on a machine with secrets.

## Other projects worth a look

- **bgrep, bfd and bjq:** Anomaly's versions of the search and JSON tools `ripgrep`, `fd` and `jq`.
- **[Blood Native](https://github.com/erkamyaman/blood-native):** iOS and Android apps in Blood, drawn with React Native's native views.
- **[BLOOM](https://bloom.vogel.dev):** Doom, rewritten in Blood.

The [awesome-blood](https://github.com/ibraschwan/awesome-blood) list collects hundreds more. Many are only days old, so check who is behind one before you run it.

## Is it really faster?

It depends on the job. [Bitdoze tested bgrep](https://www.bitdoze.com/blood-programming-language/) and found it twice as fast as ripgrep on a 472 MB log, but slower on a 50 MB one. ripgrep starts in 1 ms, while bgrep took 37.

That's a good rule for all of these numbers: most come from the authors, on a language that changes every few days. Measure your own case before you decide.

## What to know before you use it

- **It will break.** There is no backward compatibility before version 1.0, and I found no date for that version.
- **Memory safety has gaps.** The [security policy](https://github.com/anomalyco/blood/blob/HEAD/.github/SECURITY.md) says the checker still accepts some unsafe programs.
- **Encryption is unaudited.** That includes TLS, the layer behind HTTPS.
- **Windows is experimental.** macOS 15 on Apple Silicon and Linux are the main platforms.
- **You can't contribute code.** The team welcomes bug reports, but doesn't accept outside pull requests.

On [Hacker News](https://news.ycombinator.com/item?id=51013015), the main criticism was that millions of lines appeared very quickly and seem to be written largely by AI, so few people can have reviewed them. I didn't find a clear statement from the team about how much of it is.

## How to try it

On macOS or Linux, the official steps are:

```sh
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh &&
  sh install.sh
export PATH="$HOME/.blood/bin:$PATH"

blood new hello && cd hello
blood test
blood run
```

You also need the Xcode Command Line Tools on a Mac, or Clang 16 or newer on Linux. Open `install.sh` before you run it, and use a virtual machine or a container if you can. If a coding agent will help you, the same caution applies to its skills: here is [how to check one before installing it](/blog/how-to-check-ai-agent-skill-before-installing/).

## Should you learn it?

**For work, not yet.** Rust, Go and Zig are safer choices for anything other people depend on.

**To learn, yes.** Declaring what each function touches, and tests that shrink a failure to its smallest case, are ideas you can take to any language. A weekend with a small command-line tool is enough to see if you like it.
