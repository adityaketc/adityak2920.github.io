---
title: MCP servers that take a sale live in under an hour
description: A suite of MCP servers that let product and ops teams set up prices, discounts and coupons through Claude, and cut taking a sale live from two to three days to under an hour.
company: Kirana Club
year: # fill in, e.g. 2025
---

## The problem

Taking a sale live took the product and ops teams two to three days, often working day and night.

A sale is a lot of small changes that all have to be right: new prices across products, different types of discount, and a set of coupons, each of which needs an image, a description and more. People did all of it by hand, and mistakes got through.

## What I built

A suite of MCP servers that connected Claude to our databases, so product and ops could set up a sale by asking for it. For a price change or a coupon, people gave only the few details that were really needed, and the servers took care of the rest.

**The checks lived in the servers.** Commerce has a lot of rules, such as whether a product is right for a particular coupon. The MCP servers ran those checks themselves, so nobody had to remember them.

**Claude wrote the text.** It came up with the descriptions for everything in the sale.

**Gemini made the images.** We integrated the Gemini APIs directly into the MCP servers, so nobody had to make coupon images separately.

The servers weren't only for sales. Non-engineers also used them to query the database, trigger actions, and debug what went wrong.

{% comment %}[WHICH SERVERS, AND HOW YOU KEPT IT SAFE: permissions, read-only versus write, what people were not allowed to do]{% endcomment %}

## What happened

- Taking a sale live went from two to three days to under an hour
- Teams ran more experiments, because setting one up no longer took days

{% comment %}
## What I learned

[THE PART ONLY YOU CAN WRITE: what people actually used it for, what surprised you]
{% endcomment %}
