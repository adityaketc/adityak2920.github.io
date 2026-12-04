---
title: A voice agent that answers support calls in Hinglish
description: A phone agent that resolves 90% of support tickets on the call, the evals behind it, and how its cost came down to about $0.016 a minute.
company: Kirana Club
year: # fill in, e.g. 2025
---

## The problem

Kirana Club's users are in India's tier 2 and tier 3 cities. Making them find their way through an app's screens just to raise a support ticket was fundamentally wrong for them. And once they had raised one, they waited a long time for a human agent to answer, so tickets took hours to resolve.

Support after an order has to be as smooth as possible. For our users, the best way to do that turned out to be voice.

## What I built

A phone agent that talks to users in Hinglish and resolves the query on the call. It creates the ticket itself and hands over to a person only when it has to escalate.

It runs on Sarvam for speech-to-text and text-to-speech, with Gemini 2.5 Flash as the LLM in between, and costs about $0.016 (₹1.5) a minute. The first version cost $0.11 to $0.15.

## How we knew it was working

Evals were the hardest part, and the part that mattered most. Without them we had no way to tell how the agent was doing overall, or whether a change had made it better.

**Two LLM judges on every call.** Gemini 2.5 Flash and Claude Sonnet each rated every call on five questions:

- Did the agent resolve the user's query?
- Did it keep repeating itself?
- Did it understand what the user was asking?
- Did it say any of its system instructions out loud?
- Did it get stuck at a particular step?

We combined the two judges' ratings into one score out of 5 per call, and tracked it to see how the agent was performing over time.

**A feedback loop for bad calls.** In the early days, a person went through every call that scored below about 3.5 and wrote detailed feedback on it. We fed that feedback into a Claude setup, which used it to improve our prompts and tool calls.

**A golden set before every merge.** We kept a set of calls rated by humans, and ran the evals against it before any PR was merged.

**Everything on record.** We stored the entire transcript and logs of every call. Dashboards on top let us open any call, listen to the recording and see what it cost.

## Version one, in two days

We had two days to go live, so we didn't spend them choosing a model. We started with Gemini Live and put the work into the tools: giving the agent everything it needed to answer a user's query, then tuning what it said until it sounded fluent and conversational.

Once it was live, we kept improving how well it answered.

## Bringing the cost down

Gemini Live was costing us $0.11 to $0.15 (₹10 to ₹14) a minute, which commerce support can't carry. So we moved from one speech-to-speech model to separate speech-to-text, LLM and text-to-speech.

Location decided most of it. The calls were in India, and for the agent to stay conversational, the models had to be there too.

- **LLM.** Gemini 2.5 Flash was the only model we found deployed in India at the time
- **Speech.** We tried ElevenLabs, Cartesia and others, and landed on Sarvam for both speech-to-text and text-to-speech

## The product around it

An agent alone wasn't enough, so I built the product around it too: an in-app flow in React where users raise and track tickets, and a console in Next.js where human agents see live queues and call transcripts.

## What happened

- 90% of tickets resolved on the call, with no human involved
- 10K+ tickets a day going through the platform
- Resolution time down from hours to minutes
- Cost down from $0.11–0.15 a minute to about $0.016
