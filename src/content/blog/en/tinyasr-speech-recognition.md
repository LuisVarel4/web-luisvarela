---
title: "TinyASR: speech recognition in 34 MB that runs on your phone"
metaTitle: "TinyASR: Telegram's 34 MB Speech Recognition Model Explained"
description: TinyASR is Telegram's open speech recognition model. What fits in 34 MB, how fast it is, how it compares with Whisper, its known bugs and how to try it.
date: 2026-12-30
tags: [TinyASR, speech recognition, speech to text, Telegram, Whisper, on-device AI]
topics: [ai, programming]
cover: A tiny glowing orange microphone races past a giant grey one, leaving a sound wave behind it
---

TinyASR is an open speech recognition model from Telegram that turns voice into text **on your own device**, without sending the audio to a server. Each language pack is a download of about 34 MB, and on a recent high-end phone it can transcribe an hour of audio in about a minute and a half.

Its [repository](https://github.com/dkaraush/tinyasr) already has more than 11,000 stars on GitHub. Here is what it does, how it compares with Whisper, and where it still fails. This comes from its documentation, its benchmark and reports from other developers, not from a project of my own.

## What TinyASR is

ASR means *automatic speech recognition*. TinyASR is a library written in Rust plus a set of small models, and together they cover 75 languages. It runs on phones, computers and inside the browser, and it doesn't need a graphics card.

You don't download all 75 languages. They come in packs of 30 to 38 MiB, grouped by language: one has English, Russian and Ukrainian, and another has English, Spanish, Italian and Portuguese.

Besides the words, it gives you:

- **Punctuation and capital letters**, so the text is ready to read.
- **The time of each word**, useful for subtitles.
- **Live text while you speak**, and a second, more accurate pass over a finished recording.
- **Language detection**, with a separate model of about 4 MiB.

## How it fits in 34 MB

There are two main reasons:

- **Few parameters.** It has about 60 million. Whisper Large v3, OpenAI's well-known model, has 1,550 million.
- **Small numbers.** Models usually store each parameter in 16 or 32 bits. TinyASR stores most of them in 4, a technique called *quantization*. You lose some precision and save a lot of space.

The download is small, but the memory it uses while running is higher: around 120 MiB, according to its documentation.

## How it compares with Whisper

The project publishes [a benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) with 25 models. This is TinyASR next to Whisper Large v3:

<figure>
  <dl class="bars plate">
    <div>
      <dt>Download size</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:0.011"></i><b>34 MB</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:1"></i><b>3.1 GB</b></dd>
    </div>
    <div>
      <dt>Time to transcribe one hour, on a Mac</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:0.158"></i><b>30 s</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:1"></i><b>190 s</b></dd>
    </div>
    <div>
      <dt>Word errors in English</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:1"></i><b>7.8%</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:0.526"></i><b>4.1%</b></dd>
    </div>
  </dl>
  <figcaption>Shorter is better. Each pair has its own scale. Times calculated from the published speeds (120× and 18.9× real time); errors from the FLEURS test. Data: TinyASR's own benchmark, December 30, 2026.</figcaption>
</figure>

So the big model still makes about half the errors in English. In Spanish the gap is similar: 5.7% against 2.8%.

The fairer comparison is with models you could put in a phone app. Whisper Small is a 488 MB download, 14 times bigger, and TinyASR makes fewer errors in 193 of the 197 tests they share. English is where Whisper Small holds up best: it wins on FLEURS, with 6.7%.

Apple's own speech recognition also beats TinyASR in English, Spanish, French and German. If your app is only for Apple devices and those languages, start there.

These numbers come from the project itself, so take them as a guide and test with your own audio.

## How fast it really is

The README now gives higher speeds than the benchmark, after some optimizations: about 48 times faster than real time on a Galaxy Z Fold7, and 155 times on a Mac with an M5 Pro chip. Both are expensive devices.

The result I find more useful is from a cheap one. [A developer tested it on a Redmi Note 11](https://github.com/dkaraush/tinyasr/issues/38), a phone with 4 GB of memory. It transcribed 135 seconds of English in 13.4 seconds, **10 times faster than real time**. It used about 165 MB of memory, more than the documentation says.

## Why it matters

- **Privacy.** A voice note can hold a home address, a diagnosis or a bank detail. If the audio never leaves the phone, there is no copy on a server to protect.
- **No internet.** Once the pack is downloaded, it works on a plane or in a place with no signal.
- **No cost per minute.** Cloud services charge for the audio you send. Here the user's own device does the work.

Telegram already includes it in the code of its [Android app](https://github.com/TelegramMessenger/Telegram-Android), which is also the best example of a real integration.

## What to know before you use it

- **It can lose words.** There are open reports of [recordings that lose speech after a pause](https://github.com/dkaraush/tinyasr/issues/107), and of [live text that drops the first word of a sentence](https://github.com/dkaraush/tinyasr/issues/30). For the first one, the person who reported it splits the audio at the pauses and adds 0.3 seconds of silence before each piece.
- **It's weaker with real conversations.** On recordings of meetings in English, its errors go up to 27.7%.
- **It doesn't say who is speaking.** The documentation doesn't list speaker separation.
- **The license just changed.** It was GPL until December 29, 2026, and now it's [Apache 2.0](https://github.com/dkaraush/tinyasr/blob/HEAD/LICENSE), which lets you use it in closed-source apps. Many articles still mention the old one.

Don't use it without a human review where one wrong word matters, such as medical notes or legal records.

## How to try it

The quickest way is the [web demo](https://dkaraush.github.io/tinyasr/web/). Choose a language, then record yourself or drop a file on the page. The model runs in your browser, and the page tells you how fast it was on your device.

To use it in an app, build the library. You need Git and [Rust](https://rust-lang.org/tools/install/):

```bash
git clone https://github.com/dkaraush/tinyasr.git
cd tinyasr
cargo build --release --features c-api
```

The repository already includes the models, so the download is large. The library ends up in `target/release/libtinyasr.a`, and the functions you can call are in `include/tinyasr.h`. They're in C, so you can call them from Swift, Kotlin, Python and most other languages.

## Should you use it?

**Yes, if the audio should stay on the device.** Dictation, voice notes and subtitles for a mobile app are a good fit, above all in languages where phones don't offer good recognition.

**No, if accuracy comes first** and you have a server. A bigger model will make fewer mistakes.

Either way, record five minutes of the audio your users will really send, with their accents and their noise, and count the errors. That tells you more than any table.
