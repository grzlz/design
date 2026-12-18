# Design

Ask an AI for a "minimalist" page and you get its idea of minimalist. These skills teach Claude mine.

**See them side by side: [grzlz.github.io/design](https://grzlz.github.io/design/)**

Each skill is one design phrase and a short list of what it means. Use the phrase in a request, and Claude designs to that definition.

All three pages below answer the same brief: a landing page for The Lending Shed, a made-up neighborhood tool library. The main difference is the phrase and its definition.

## Minimalist

Quiet. A calm, pale page where nothing shouts. A few big, bold elements can make a great page, but that is a different style.

![A cream page with small dark text and a grid of pale green tool icons](examples/minimalist/with.jpg)

[Read the skill](skills/minimalist/SKILL.md)

## Radical new design

The structure, color and type all come from the subject. Here, the headline is built from folding rulers.

![A green page with the words "Borrow the ladder" built from yellow folding rulers](examples/radical-new-design/with.jpg)

[Read the skill](skills/radical-new-design/SKILL.md)

## Infographic website

The graphics do the explaining. A real chart leads, large text says what it means, and the page then shows why it matters to you.

![A yellow page comparing a drill used 4 days a year at home with one used 212 days at the library](examples/infographic-website/with.jpg)

[Read the skill](skills/infographic-website/SKILL.md)

## Install

In [Claude Code](https://claude.com/claude-code), run these one at a time:

```
/plugin marketplace add grzlz/design
/plugin install design-vocabulary@grzlz-design
```

Then ask for what you want:

> Design a minimalist landing page for my bakery.

You can also name the skill yourself, with `/design-vocabulary:minimalist`.

To use just one, copy its folder from [`skills/`](skills) into `~/.claude/skills/`.

## Where the definitions come from

I gave AI models the same design briefs, looked at what came back, and noted what matched the phrase in my head and what didn't. Those notes became the rules. Then I compared pages made with and without each definition on a new subject, and picked the one with the definition all three times.

These are still drafts. I've only tested them on landing pages with Claude Opus 5.5, and I knew which page was which when I picked. They describe one person's taste, so if your "minimalist" is different, copy a skill and change the rules.

## The website

The site in `docs/` is built from the skills and `examples/`. After changing a skill, run `node scripts/build-site.mjs`.

## License

[MIT](LICENSE). Use, change and share these freely.
