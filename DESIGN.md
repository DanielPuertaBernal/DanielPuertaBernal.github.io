---
name: Daniel Puerta Bernal · The Logbook
description: A working engineer's logbook. Paper, ink, and one vermilion pen.
colors:
  paper: "#f5efe2"
  paper-raised: "#ece4d2"
  ink: "#1c2234"
  ink-soft: "#4b5266"
  rule: "#d2c8b0"
  vermilion: "#b3341a"
  night-paper: "#111726"
  night-raised: "#192034"
  night-ink: "#eee6d3"
  night-ink-soft: "#a9adb8"
  night-rule: "#2b3550"
  lamp: "#f39a63"
typography:
  display:
    fontFamily: "Newsreader, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "2px"
  md: "3px"
spacing:
  sm: "0.75rem"
  md: "1.5rem"
  lg: "3.25rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.1rem"
    height: "2.75rem"
---

# Design System: The Logbook

## Overview

**Creative North Star: "The Logbook."** The site is a working engineer's logbook: dated entries on warm paper, a margin ruled by a single thread, and a pen that marks the one thing that matters. The visitor is a recruiter or an engineer reading the way people read a log, skimming entries until something specific catches. It borrows the form of a ship's or lab logbook (the Spanish *bitácora*, the same family of word as the *rumbo* he named an app after) because Daniel's work is operational: servers he keeps running, a university system that people use daily, software shipped as downloads. A logbook records what actually happened.

Mode is Experience/Persuade: the work leads, chrome recedes. Everything is typeset, nothing is decorated.

Rejected on purpose: the dark-gradient developer portfolio, terminal-green hacker costume, glass cards, bento grids, icon-card grids, emoji, badge walls, and a typing animation. The previous site looked like that and so does every classmate's.

## Colors

One ink, one paper, one signal. Two themes with the same structure.

- **Paper** `#f5efe2` ground, **Paper raised** `#ece4d2` for printed figures. **Ink** `#1c2234` (a blue-black, never pure black) for type and heavy rules. **Ink soft** `#4b5266` for secondary text (6.8:1 on paper). **Rule** `#d2c8b0` for hairlines.
- **Vermilion** `#b3341a` is the pen: the thread down the margin, link underlines, the circled word, the filter underline, focus rings. 5.3:1 on paper, so it also works as text. It marks and never fills large areas.
- **Night watch** is the dark theme, not an inversion: **night paper** `#111726`, **night ink** `#eee6d3`, **night ink soft** `#a9adb8`, **lamp** `#f39a63` (the pen by lamplight, 8.2:1).
- Use rule: accent on 5% of any screen or less. Backgrounds are never gradients.

## Typography

- **Newsreader** (self-hosted, OFL) carries everything a person reads: the name, headings, body, buttons. Roman for statements, *italic* for voice (surname, section titles, organisations, the email). It has an optical-size axis, so display sizes get finer details.
- **IBM Plex Mono** (self-hosted, OFL) is only for measurement and record: dates, tags, the *now* labels, coordinates, the local clock, figure captions, the project filter. It never sets running text.
- Scale: display 6rem max, headline 3rem, title 1.75rem, body 1.1875rem, mono 0.8125rem. Body measure about 60ch. Tracking tightens with size down to -0.035em.

## Layout

A ledger. Below the hero the order is projects first (the work is what a visitor came for), then about, focus, experience, stack and contact. Every section is a two-column page: a 12rem left rail that holds the section title in italic (sticky while its section scrolls) and the content column to its right. A 1px thread runs down the gutter between them and fills in vermilion as the visitor scrolls (scroll-driven animation, absent in browsers without support and under reduced motion). Each section opens on a full-width ink rule with a small ring where it crosses the thread.

Inside the content column rows are separated by hairline rules, not boxes: focus areas are rule-separated rows, experience is a dated log, projects are entries with a printed figure beside them (name first, the mono language line sits under the title, never above it), the stack is a typeset index with documentation links. Below 820px the rail folds into a heading above the content and the thread disappears.

## Elevation & Depth

Flat paper. The only shadow is under a printed figure (a project screenshot in a thin paper frame), soft and offset: it lifts a print off the page. No glow, no blur, no glass.

## Shapes

Square-ish: 2 to 3px radii on buttons, none on rules. App icons keep their own rounding. No pills, no circles except the small ring on the thread.

## Components

- **Buttons:** serif label, 1.5px ink border, 3px radius, 44px tall. Primary is solid ink; hover turns vermilion. Icons are drawn once as masks and tinted by the text colour.
- **Pen marks:** hand-drawn SVG strokes in vermilion: a loop around "internships." (clear of the "&" before it) and an underline beneath the email. Each draws once (700 to 900 ms, exponential ease-out); static under reduced motion.
- **Now block:** a labelled definition list (mono label, serif value) between an ink rule and hairlines.
- **Printed figure:** screenshot in a paper-raised frame, one-pixel rule, soft lifted shadow, mono caption.
- **Filter:** mono text buttons, active one underlined in vermilion, a live count at the right, state kept in the URL.
- **Top bar:** italic name, mono nav, current section underlined in vermilion, outlined Contact. On mobile the nav becomes a full-sheet list set in large italic.

## Do's and Don'ts

**Do**
- Write the way a log reads: first person, specific, short.
- Let rules, not boxes, organise content. Keep the thread continuous.
- Use mono only for data and measurement.
- Check both themes: every text pair is at least 4.5:1.
- Keep motion to the pen stroke on arrival and the thread on scroll.

**Don't**
- No gradients, glass, glow, hard offset shadows, emoji, or icon-card grids.
- No kicker labels above headings, no section numbers, no hero-metric tiles.
- No terminal costume (green on black, fake prompts, typing animation).
- Don't fill the accent into large areas, and don't add a second accent.
- Don't invent facts, metrics, or testimonials; don't show SIGEM screens or any phone number.
