<!-- discovery:md -->
---
title: "Our search found the right document. Then it cut off the answer."
url: https://amplifylabsai.com/blog/ai-retrieval-cut-off-answer.html
description: "Before buying a smarter AI model, check what it is actually reading. A six-case synthetic retrieval test, lessons from 40 million scientific documents, and a practical evidence-checking prompt."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / AI reliability engineering / December 11, 2026

# Our search found the right document. Then it cut off the answer.

Before you buy a smarter AI model, check what your existing one is actually reading.

By David Silva Smith · Amplify Labs AI

Imagine asking your company's AI assistant for a replacement part number.

It searches your records. It finds exactly the right document. Then it gives the AI the beginning of the document instead of the part containing the answer.

Congratulations. You've successfully automated the process of looking in the wrong place.

At Amplify Labs AI, we've been exploring how to make artificial intelligence systems more reliable. A fascinating research project prompted us to examine our own software—and we found an opportunity for improvement hiding in a surprisingly simple place.

## Forty million documents and one overlooked number

In August 2026, researcher Fareed Khan published [*Structuring 40 Million Documents into an Agentic Knowledge Graph*](https://levelup.gitconnected.com/structuring-40-million-documents-into-an-agentic-knowledge-graph-92010e609dfa) in Level Up Coding.

He processed approximately 40 million scientific documents, extracting 929 million existing relationships in 10.8 minutes without generative AI calls for that parsing step. Building the rest of the system, including document embeddings, required additional computation.

What caught our attention wasn't the size of the graph. It was a mistake in the software evaluating the answers: the text limit often removed the endings of abstracts, which could contain decisive conclusions. Widening that limit from 1,100 characters to 3,000 increased the reported accuracy from 67.9% to 82.4%.

**Same model. A 14.5 percentage-point improvement without a model upgrade.**

### What if we let the AI read more?

Accuracy in Khan's 1,000-question text-limit sweep

1,100 characters
