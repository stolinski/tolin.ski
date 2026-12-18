---
title: 'AI Coding Benchmarks: How Do You Know Which Model Is Best?'
date: '2026-12-18'
tags:
  - ai
  - benchmarks
  - agents
  - css
category: posts
status: LIVE
---

<svelte:head>
	<meta name="description" content="I built SyntaxBench and had developers judge the results blind. Here’s how to read AI coding benchmarks, spot misleading scores and test models on your own work." />
</svelte:head>

<iframe class="youtube" width="100%" src="https://www.youtube.com/embed/tnjCqKhIvbM" title="Do We Know Which Models Are Actually Good?" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

I asked a bunch of AI coding agents to make a 15-second video explaining CSS anchor positioning. In the [SyntaxBench results](https://bench.syntax.fm/) I pulled for this post, **30 out of 36 runs got a perfect score.**

Great. Which one do we put in a Syntax video?

I still have to watch them.

That's the part of AI benchmarks I wanted to get to the bottom of. Every time a new model drops, there's a chart showing me it's the best model I've ever used. Then I spend an afternoon asking it to do some CSS and, well, the vibes are off.

So I talked to people who build and test these things, built a benchmark around the work we do at Syntax, and took the model names off the results so CJ and Wes could judge the work blind.

If you're trying to pick the best AI model for coding, I'd use the public leaderboards to narrow it down to two or three. Then I'd give them a task you've already had to explain to an agent twice. **Save the first prompt, before you told it how to fix its mistake.** That's a really good test.

## What does a perfect AI benchmark score actually mean?

Here's the brief for that video. Build an animation in HTML, CSS and JavaScript that shows how CSS anchor positioning and `@position-try` work. You've got 1280 by 720 pixels and 15 seconds. Go.

There's a bunch of stuff I can check with code. Did the JavaScript throw? Does anything stick out of the frame? Is there enough contrast to read the text? If I jump to the same point in the animation twice, do I get the same frame? That last one matters because we're rendering the thing to video, frame by frame.

Now imagine a tooltip anchored above a button. The button moves toward the top of the screen. The tooltip runs out of room, so it flips underneath.

If the animation cuts straight to the tooltip underneath the button, you miss the whole reason for the feature. I want to see it **almost run out of room**. Give me a beat to anticipate the problem. Then show me what the browser does about it.

How long is a beat? Good luck writing that unit test.

That's why we also put the rendered videos side by side and have people judge the storytelling, motion and production quality. The 30 perfect scores were on the automated checks in the December 17 snapshot, across repeated runs and different setups. They weren't 30 different models, and they certainly weren't 30 votes to ship a video.

## How to read an AI coding leaderboard

When I see a percentage on a launch slide, I want to be able to finish this sentence:

> The model did **what**, using **which tools**, according to **whom**, how **often**?

Take a coding benchmark like SWE-bench. You start with a GitHub issue and a copy of the repository from before the fix. The agent makes a patch. The grader runs tests to see if the bug went away and if things that worked before still work.

That sounds pretty close to my job! Now change one thing at a time.

- **The task.** Did I get a reproducible issue with a stack trace, or a screen recording from somebody saying, “It does this sometimes”?
- **The harness.** That's the software around the model. Can it search the repo, open a browser, look at a screenshot, run the tests and try again? How much time does it get?
- **The grader.** Did the tests check what the user asked for, or did they check that I implemented it exactly the way the original developer did?
- **The math.** Did it work on the first try, or did one of five attempts work? Who picked the good one?

That last distinction is what you're looking at when you see **pass@1 vs. pass@5**. One estimates the chance a single attempt works. The other estimates the chance at least one of five works. If I can run a cheap, reliable test to pick the winner, five attempts might be a great deal. If I have to watch five edits of a podcast, you've just given me a job.

The harness question is why I wanted two ways to run [SyntaxBench](https://bench.syntax.fm/). In one, we put models in the same stripped-down coding agent, Pi. In the other, we run them in their own tools, like Claude Code or Codex, without my personal configuration. I'm curious which model does better given the same tools. I'm also curious which tool I should open Monday morning. Those are different questions.

## Why good benchmarks go bad

One of the weirder things I learned digging into this is that a benchmark can get worse at both ends. A model can get credit for a problem it didn't figure out and lose credit for one it solved.

[SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/) was a set of 500 real software issues that people had gone through by hand. In February 2026, [OpenAI explained why it stopped using it to measure its newest models](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/).

On one end, the issues and fixes were public. Researchers got models to reproduce details of original patches from remarkably little information. If the answer was in the training data, it's hard to tell whether you're measuring debugging or recall. That's **benchmark contamination**.

On the other end, OpenAI audited 138 problems that models were struggling with and found flawed tests in nearly 60% **of that difficult subset**. That's an important qualifier. It doesn't mean 60% of the entire benchmark was broken.

Say I ask you to fix how my app handles an empty search. You fix it. My test imports a helper called `normalizeQuery` that I never asked you to write. You handled it inline. You fail.

Now imagine the model gets better and better at fixing the straightforward issues. What's left to separate the top models? Increasingly, it's stuff like that helper.

### What are benchmaxxing and overfitting?

If you've ever worked somewhere that measured developer productivity by tickets closed, you know Goodhart's law. Tell me I'm being evaluated on ticket count and I'm about to get really good at breaking one bug fix into eight tickets.

**Benchmaxxing** is optimizing for the benchmark score. **Overfitting** is when the gains on the examples you've practiced don't carry over to new ones. You can get there without ever seeing the answer key. Keep testing me on neatly scoped issues with a single right answer and I'll get a lot of practice at those. I won't get much practice at asking, “Hang on, should we even build this?”

There's a funny upside. If I want models to get better at the CSS and video work I care about, maybe I *should* make a public test for it. I'd love for somebody to optimize for that. I'll just need to keep a few new examples to myself so I can tell if it worked.

## Which AI benchmarks are worth looking at?

I still look at benchmarks. I just go to different places depending on what I'm trying to find out.

- [Artificial Analysis](https://artificialanalysis.ai/) is where I'd start for a broad comparison. Look at speed and price alongside the intelligence scores. A small improvement gets a lot less exciting if I'm waiting on it 40 times a day.
- [Arena](https://arena.ai/) lets people compare anonymous responses to their own prompts. That's useful if you want to know which answer people prefer. I'd still run the code before assuming the better-looking answer works.
- [LiveCodeBench](https://livecodebench.github.io/) adds programming problems over time. Looking at problems published after a model's training cutoff helps with the memorization question. It won't tell you how well an agent navigates your particular mess of a repo.
- [SyntaxBench](https://bench.syntax.fm/) is where you can dig into our runs. Alongside coding tasks, we had agents work in DaVinci Resolve, cut a two-camera podcast down to a story and turn horizontal footage into a vertical short.

That last one's a great example of why I still trust the vibes a little bit. I can tell you the short should be 25 to 42 seconds, fill a 9:16 frame and start and end on complete thoughts. I can give you a transcript. You can do all of that perfectly and pick the least interesting 30 seconds of the conversation.

## How to build a personal benchmark for your coding agent

You don't need to build a whole website. Here's one I'd use for a slide-out navigation bug.

**1. Save the failure.** Keep the starting commit, the original prompt and the trace. A trace is the record of what the agent did along the way: the files it read, commands it ran, edits it made and results it got back. If you had to jump in, save the point where you did.

**2. Replay the original request.** Give each agent a fresh checkout at that commit and the same prompt. Leave out the fix you discovered halfway through the conversation.

> On mobile, if I open the nav, tap a link and then hit Back, sometimes I can't scroll the page anymore. Can you fix it?

**3. Write down what counts as fixed before you look at the patches.** I'd try the exact steps above. I'd also dismiss the menu without navigating, resize to desktop with it open and make sure the page behind the open menu still doesn't scroll. Otherwise an agent could delete the scroll lock entirely and pass my first test.

**4. Hide the names and try the result.** Use the app first. Then read the diff. Did it fix the lifecycle of the menu, or did it sprinkle scroll resets all over the router? Which patch would you want to maintain?

**5. Count your time, too.** Record the cost, elapsed time and how many times you had to step in. Run it again before you declare a winner. Then try a different kind of task, preferably one where the right move is to ask you a question.

The most useful thing you can save is the moment you said, “No, that's not what I meant.” If you only keep the final prompt that worked, you've done a bunch of the thinking for the next model. I want to know if it'll do that part for me.

And yes, now that [SyntaxBench is public](https://bench.syntax.fm/), the clock's ticking on that one too.
