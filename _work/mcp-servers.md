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

A suite of MCP servers that connected Claude to our backend, so product and ops could set up a sale by asking for it. That covered pricing rules, discounts, coupons, images and more.

**It worked out what it could.** Taking a seller live in a sale used to mean getting the list of their products and adding each one. Claude and the servers now worked that out themselves. They used past work too: from the last ten coupons someone had made for a seller, say, Claude could suggest what the next one should be.

**It made the content.** Claude wrote the descriptions. For images, we integrated the Gemini APIs directly into the servers.

The servers weren't only for sales. Non-engineers also used them to query the database, trigger actions, and debug what went wrong.

## How we kept it safe

These servers changed real prices and coupons, so nothing was created in one click. It always took three steps:

1. Claude asked for the required details, the ones it shouldn't guess
2. It showed the parameters it was going to use, including any it had assumed
3. It went ahead only once the person said yes

**No direct access to the database.** When someone wanted to query data, the query went through a PII proxy that sat between the MCP servers and our databases. For everything else, the servers called our backend APIs, both to fetch data and to create things.

**The same permissions as our dashboards.** I already owned the access control behind the internal dashboards where teams set up sales and took sellers live. The MCP servers used the same one, so someone who wasn't allowed to update a coupon got an error from the server.

**Checks at three levels.** Some ran in the MCP servers, such as whether a product was right for a particular coupon. Some ran in the backend. And Claude itself caught things like a missing field or a margin that looked wrong.

**Servers that kept up with the code.** If an engineer made a new coupon field required, an out-of-date MCP server would keep trying to create coupons without it. So we added a Markdown file to every codebase, which made sure that a change to the coupon code, say, was carried over to the MCP server code too.

We spent about a month fine-tuning all of this to avoid mistakes.

## What happened

- Taking a sale live went from two to three days to under an hour
- Teams ran more experiments, because setting one up no longer took days

{% comment %}
## What I learned

[THE PART ONLY YOU CAN WRITE: what people actually used it for, what surprised you]
{% endcomment %}
