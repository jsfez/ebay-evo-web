import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { argosScreenshot } from "@argos-ci/playwright";
import { expect, test } from "playwright/test";
import type { Page } from "playwright/test";

/**
 * Argos runs the same surface Percy does: every Skin story, at the four widths
 * declared in packages/skin/.percy.yml.
 */
const WIDTHS = [320, 512, 768, 1280];
const HEIGHT = 800;

const STORYBOOK_DIR = new URL(
  "../packages/skin/_site/public/storybook/",
  import.meta.url,
);

type StoryEntry = { id: string; title: string; name: string; type?: string };

function readStories(): StoryEntry[] {
  const indexPath = fileURLToPath(new URL("index.json", STORYBOOK_DIR));
  const index = JSON.parse(readFileSync(indexPath, "utf8")) as {
    entries: Record<string, StoryEntry>;
  };
  return Object.values(index.entries).filter(
    (entry) => (entry.type ?? "story") === "story",
  );
}

const stories = readStories();

/** ARGOS_ONLY=<substring> narrows a local run to the stories being debugged. */
const only = process.env.ARGOS_ONLY;
const selected = only
  ? stories.filter((story) => story.id.includes(only))
  : stories;

/**
 * Playwright rejects duplicate test titles, and "title › name" is not unique
 * across story files. Only disambiguate the labels that actually collide.
 */
const labelCount = new Map<string, number>();
for (const story of selected) {
  const label = `${story.title} › ${story.name}`;
  labelCount.set(label, (labelCount.get(label) ?? 0) + 1);
}

/** Freeze SVG SMIL on a deterministic frame: it ignores CSS motion settings. */
async function pauseSvgAnimations(page: Page) {
  await page.evaluate(() => {
    for (const svg of document.querySelectorAll("svg")) {
      if (typeof svg.pauseAnimations === "function") {
        svg.setCurrentTime(0);
        svg.pauseAnimations();
      }
    }
  });
}

/** Wait until two consecutive samples of the markup are identical. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const read = () => document.body.innerHTML;
    let previous = read();
    for (let i = 0; i < 40; i++) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      const current = read();
      if (current === previous) return;
      previous = current;
    }
  });
}

/**
 * Let transitions that have an end actually end. A resize restarts them, and
 * they move pixels without touching the markup, so the settle loop is blind to
 * them. Infinite animations are left alone: Argos freezes those at capture.
 */
async function waitForFiniteAnimations(page: Page) {
  await page.evaluate(async () => {
    const running = document.getAnimations().filter((animation) => {
      if (animation.playState !== "running") return false;
      const timing = animation.effect?.getComputedTiming();
      return typeof timing?.endTime === "number" && isFinite(timing.endTime);
    });
    if (running.length === 0) return;
    await Promise.race([
      Promise.all(running.map((animation) => animation.finished.catch(() => {}))),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);
  });
}

async function stabilize(page: Page, width: number) {
  await page.setViewportSize({ width, height: HEIGHT });
  await page.evaluate(() => document.fonts.ready);
  // Wake every size observer once the real fonts are in, then let it settle.
  await page.setViewportSize({ width, height: HEIGHT + 1 });
  await page.setViewportSize({ width, height: HEIGHT });
  await waitForFiniteAnimations(page);
  await settle(page);
  await pauseSvgAnimations(page);
}

for (const story of selected) {
  const label = `${story.title} › ${story.name}`;
  const title =
    (labelCount.get(label) ?? 0) > 1 ? `${label} (${story.id})` : label;

  test(title, async ({ page }) => {
    await page.setViewportSize({ width: WIDTHS.at(-1)!, height: HEIGHT });
    await page.goto(
      `/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`,
    );

    // Storybook 10 exposes the active renders as an array, keyed by story id.
    await page.waitForFunction(
      (id) => {
        const preview = (window as any).__STORYBOOK_PREVIEW__;
        const render = preview?.storyRenders?.find((r: any) => r.id === id);
        return (
          render && (render.phase === "completed" || render.phase === "finished")
        );
      },
      story.id,
      { timeout: 30_000 },
    );

    for (const width of WIDTHS) {
      await stabilize(page, width);

      // Dialogs, drawers and toasts render in a fixed layer, so `body` collapses
      // to its padding: capture the viewport for those, the content for the rest.
      const hasFixedLayer = await page.evaluate(() =>
        [...document.querySelectorAll("body *")].some((el) => {
          const style = getComputedStyle(el);
          if (style.position !== "fixed") return false;
          const box = el.getBoundingClientRect();
          return box.width > 100 && box.height > 100;
        }),
      );

      // Anything still busy at this point is the state the story wants to show.
      const staysBusy = await page.evaluate(
        () => document.querySelector('[aria-busy="true"]') !== null,
      );

      await argosScreenshot(page, `${label} [${width}]`, {
        ...(hasFixedLayer ? { fullPage: false } : { element: "body" }),
        stabilize: { waitForAriaBusy: !staysBusy },
      });
    }

    expect(true).toBe(true);
  });
}
