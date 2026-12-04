---
title: Work
description: Everything Aditya Kumar has worked on, company by company – Salesforce, Kirana Club (now part of Meesho) and Retail Pulse.
permalink: /work/
redirect_from:
  - /experience/
  - /my-experience/
  - /skills/
  - /projects/
---

<header><h1>Work</h1></header>

<section markdown="1">

{% include company.html name='<a href="https://www.salesforce.com/in/">Salesforce</a>' dates="Oct 2026 — now" role="Senior Member of Technical Staff" %}

I work on Marketing Data Studio, a Marketing Cloud tool that lets marketers prepare customer data for downstream communications. They build multi-step automations that run on a schedule or fire in real time.

</section>

<section markdown="1">

{% include company.html name='<a href="https://kirana.club/">Kirana Club</a>, now part of <a href="https://www.meesho.com/">Meesho</a>' dates="Jan 2023 — Oct 2026" role="First engineer" %}

A social commerce app. It grew to 10M+ downloads and 1.5M+ monthly active users while I was there, and I had a hand in most of what ran underneath it.

### Commerce
{: .group}

- The core backend in Go for 200K+ daily users: feed, order life-cycle and onboarding for 500+ sellers
- A centralised inventory and SKU system that lifted fulfilment by 20%
- The seller dashboard in Next.js, with order and inventory tables and sales charts
- A shared component library used across seller and ops tools

### AI and support
{: .group}

- [A phone voice agent](/work/voice-agent/) that resolves queries in Hinglish, handling 90% of tickets on the call and routing to a human only on escalation
- The support platform around it: an in-app flow in React to raise and track tickets, and an agent console in Next.js with live queues and call transcripts. 10K+ tickets a day, with resolution time down from hours to minutes
- [A suite of MCP servers](/work/mcp-servers/) that let non-engineers query the database, trigger actions and debug on their own. Taking a sale live went from days to under an hour

### Data and location
{: .group}

- A self-managed ClickHouse cluster with a RabbitMQ ingestion pipeline, taking 200M+ events a day
- [A reverse geocoding service](/work/geocoding/) built on open-source map data that replaced the Google Maps API, at under 30ms
- A Nearby Users system on H3 indexing that powers vicinity-based notifications at under 100ms p99

</section>

<section markdown="1">

{% include company.html name="Retail Pulse" dates="Aug 2020 — Jan 2023" role="Machine Learning Engineer" %}

Computer vision for retail: telling enterprise brands what is actually on the shelf, from photos.

- A multistage recognition pipeline: YOLO detection, deep metric learning for fine-grained classification, FAISS similarity matching and screen recapture detection
- Trained on 15M+ images, 92% accurate across a catalogue of 25K+ SKUs
- Scaled to a 2K+ RPS peak in production
- Powered an analytics platform showing shelf compliance and stock availability across thousands of outlets, for clients including Unilever, PepsiCo and Udaan

</section>

<section markdown="1">

## Earlier

Data science internships at Humonics Global and Sparrosense. B.Tech in Electronics and Communication from GGSIPU, New Delhi, 2017 to 2021.

Merged contributions to OpenCV. Secure and Private AI scholarship from Facebook and Udacity.

</section>
