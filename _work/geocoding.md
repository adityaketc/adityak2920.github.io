---
title: Replacing the Google Maps API with our own geocoder
description: A reverse geocoding service on open-source map data that answers in under 30ms, with no external API.
company: Kirana Club
year: # fill in, e.g. 2025
---

## The problem

We were calling the Google Maps API every time we needed to turn coordinates into an address.{% comment %} [WHY THAT STOPPED WORKING: cost, volume, latency]{% endcomment %}

## What I built

A reverse geocoding service written from scratch on open-source map data, which we run ourselves.

Once location was cheap, it opened up a second thing: a Nearby Users system on H3 indexing that sends notifications based on who is in the vicinity, kept fast with bounding-box optimisations.

## What happened

- Reverse geocoding in under 30ms, with no external API
- Nearby Users lookups at under 100ms p99

{% comment %}
## What was hard

[THE PART ONLY YOU CAN WRITE: data quality for Indian addresses, how you indexed it, what you'd do differently]
{% endcomment %}
