# Product

<!-- impeccable:product-schema 1 -->

> Headless run: no one could be asked. Every fact below comes from the owner's brief or the repository; items marked (inferred) are decisions made on his behalf and open to correction.

## Platform

web

## Stack

Static HTML, CSS and vanilla JS on GitHub Pages. No framework, no build step, no npm dependencies, no third-party trackers. Fonts are self-hosted.

## Users

- Primary: recruiters and engineering managers deciding whether to interview a junior or intern. They skim for 60 to 90 seconds, usually on a laptop, sometimes on a phone from a LinkedIn link. They want to know what he can do, what he has shipped, and how to reach him or get the CV.
- Secondary: engineers who open a repository link and land here to see who wrote it.

## Product Purpose

A personal site for Daniel Puerta Bernal, Systems Engineering student at Universidad Católica de Oriente (Rionegro, Antioquia, Colombia), currently doing his IT internship there. It makes a skeptical reader believe four things quickly: he ships real full-stack software (Angular and Django), he can run it in production on Linux (DevOps), he uses AI as a complement to engineering rather than the headline, and he is easy to contact. Success is a CV download or an email.

## Positioning

His work comes from real operating conditions: an institution's classroom, key and maintenance system he helped design and now deploys on servers he maintains, alongside open projects released as downloads (an APK, a desktop widget, a Rust CLI). A classmate's portfolio cannot truthfully copy that mix of a working university system, a Linux terminal life and finished side projects.

## Operating Context

He works in the terminal on Arch Linux (Omarchy, Hyprland). Positioning (aligned with his LinkedIn): full-stack (Angular, Django, Django Ninja, Spring Boot, Node) and DevOps (Docker, Docker Swarm, Caddy, Nginx, Gitea and GitHub Actions) are the core; AI (coding agents, local LLMs with Ollama, MCP) is a complement; games (Unity, Rust with Bevy) are on the side. Rionegro is in the Andean highlands of Antioquia. Spanish is his native language; the site is written in English for international recruiters, with a Spanish CV also offered.

## Capabilities and Constraints

- Content is fixed: the projects (Taskline, nagare, SIGEM, rumbo, hexfall, inventario-movil), the experience and education timeline, the stack lists with documentation links, contact links and the two CV downloads (English, Spanish).
- Never a phone number. Never SIGEM screenshots (institutional data); the UCO seal is acceptable.
- Never invent claims, metrics, employers or testimonials. Copy may be rewritten for voice, not for facts.
- Light and dark themes with a toggle. WCAG AA, visible focus, reduced-motion support, semantic landmarks, keyboard navigation for the menu and filters.
- Site language: English.

## Brand Commitments

- Name: Daniel Puerta Bernal. Existing favicon and logo mark in `assets/` (a hand-drawn "D", may be replaced by the redesign).
- Voice (inferred): first person, plain, specific and a little dry. States what he built and how it runs. No hype, no "passionate about", no buzzword stacks.
- Anti-reference: a classmate's GitHub profile and portfolio (emoji headings, badge walls, stats cards, typing SVG, dark-gradient developer template). The owner asked for "un diseño personal y único… nada genérico".

## Evidence on Hand

- Real screenshots: `assets/taskline-panel.webp`, `assets/projects/rumbo-goal.webp`, `assets/projects/rumbo-quick-add.webp`, concept art `assets/projects/hexfall-arena.webp`, logos for Taskline, nagare, rumbo, and the UCO seal.
- CVs: `assets/cv/Daniel-Puerta-Bernal-CV-EN.pdf`, `assets/cv/Daniel-Puerta-Bernal-CV-ES.pdf`.
- No testimonials, metrics or customer names exist; do not fabricate any. nagare's new desktop GUI has no screenshot yet.

## Product Principles

1. Show the work before the résumé: projects and what they run on carry the argument.
2. Be specific about where it runs. A server, a repository or a download beats an adjective.
3. One memorable idea, built with craft, instead of many tricks.
4. Contact and CV stay one gesture away on every screen size.
5. Everything is readable and operable with keyboard, screen reader and reduced motion.

## Accessibility & Inclusion

WCAG 2.2 AA target. Honor `prefers-reduced-motion` and `prefers-color-scheme`. Visitors read English as a second language in many cases: keep sentences short.
