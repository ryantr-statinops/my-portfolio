import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { projectCatalogSchema } from "../../app/data/project-schema";
const projects = projectCatalogSchema.parse(JSON.parse(readFileSync(new URL("../../app/data/projects.json", import.meta.url), "utf8")));

test("homepage exposes metadata and the Project Hub", async ({ page }) => {
  const response = await page.goto("./");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Ryan Tran/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://ryantr-statinops.github.io/my-portfolio/");
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.locator("[data-project-hub]")).toHaveCount(1);
  const expandBtn = page.getByRole("button", { name: /View All Projects/i });
  await expect(expandBtn).toBeVisible();
  await expandBtn.click();
  await expect(page.locator("[data-project-overview]")).toHaveCount(projects.length ? 1 : 0);
  await expect(page.locator("[data-project-category]")).toHaveCount(5);
  await page.locator('[data-project-category="data-engineering"]').click();
  await expect(page.locator('[data-project-category="data-engineering"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-project-overview]")).toHaveCount(projects.some(p => p.category === "data-engineering") ? 1 : 0);
});

test("Hero and desktop navigation lead to the Hub", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("link", { name: "VIEW PROJECTS", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("#projects")).toBeInViewport();
  await expect(page.getByRole("link", { name: "STRATEGY", exact: true })).toHaveCount(0);
});

test("mobile full-scroll navigation and keyboard controls work without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  const expandBtnMobile = page.getByRole("button", { name: /View All Projects/i });
  await expect(expandBtnMobile).toBeVisible();
  await expandBtnMobile.click();
  await page.locator('[data-project-category="all"]').focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator('[data-project-category="software-engineering"]')).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Hub remains readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("./");
  await expect(page.locator("#project-hub-title")).toBeVisible();
  await expect(page.locator("[data-project-overview]")).toHaveCount(projects.length);
  for (const project of projects) await expect(page.locator("[data-project-fallback]")).toContainText(project.title);
  await expect(page.locator("[data-project-category]")).toHaveCount(0);
  await context.close();
});

test("legacy Hub anchor and reduced motion remain supported", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#intelligence-hub");
  await expect(page.locator("#projects")).toBeInViewport();
});

test("published projects expose matching status and repository in every category", async ({ page }) => {
  await page.goto("./");
  const expandBtn = page.getByRole("button", { name: /View All Projects/i });
  await expect(expandBtn).toBeVisible();
  await expandBtn.click();
  for (const category of ["software-engineering", "data-engineering", "ai-engineering", "other"]) {
    await page.locator(`[data-project-category="${category}"]`).click();
    const entries = projects.filter(p => p.category === category);
    await expect(page.locator("[data-project-select]")).toHaveCount(entries.length);
    for (const project of entries) {
      const button = page.locator(`[data-project-select="${project.id}"]`);
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const panel = page.locator("#project-overview-panel");
      await expect(panel.getByRole("heading")).toHaveText(project.title);
      await expect(panel.locator("[data-project-status]")).toHaveAttribute("data-project-status", project.status);
      await expect(panel.getByRole("link")).toHaveAttribute("href", project.links.github);
      await expect(panel.getByRole("link")).toHaveAttribute("rel", "noopener noreferrer");
    }
  }
});

test("About Me exposes the approved profile and six focus cards", async ({ page }) => {
  await page.goto("./");
  const about = page.locator("#about-me");
  await expect(page.locator("#main-content")).not.toContainText("CURRENT FOCUS");
  await expect(about).toHaveAttribute("aria-labelledby", "about-me-title");
  await expect(about.locator("[data-focus-card] h4")).toHaveText([
    "Backend Engineering", "Data Engineering", "AI Infrastructure",
    "Infrastructure", "Quantitative Analytics", "Statistics → Engineering",
  ]);
  await expect(about).toContainText("Ton Duc Thang University");
  await expect(about).toContainText("HUB Network");
  await expect(about).toContainText("MINI HIPPO");
  await expect(about).toContainText("Ho Chi Minh City Statistics Office");
  await expect(about).toContainText("Organizations");
  await expect(about).toContainText("Ton Duc Thang University Startup Club");
  await expect(about).toContainText("Open to internship and entry-level opportunities");
  for (const href of ["https://www.linkedin.com/in/ryan-tr/", "https://github.com/ryantr-statinops"]) {
    const link = about.locator(`a[href="${href}"]`);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAccessibleName(/opens in a new tab/);
  }
  await expect(about.locator('a[href="mailto:trankhang2856@gmail.com"]')).toHaveText("trankhang2856@gmail.com");
  await expect(about.locator('a[href="tel:+84987357707"]')).toHaveText("0987 357 707");
});

test("About Me navigation and responsive cards work at every breakpoint", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1280, 768, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    if (width === 320) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "About", exact: true }).click();
    } else {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Experience", exact: true }).click();
    }
    await expect(page).toHaveURL(/#about-me$/);
    await expect(page.locator("#about-me-title")).toBeInViewport();
    const title = await page.locator("#about-me-title").boundingBox();
    expect(title!.y).toBeGreaterThan(30);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("About Me is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("./#about-me");
  const about = page.locator("#about-me");
  await expect(about).toContainText("Statistics Student");
  await expect(about.getByRole("heading", { name: "Open to work" })).toBeVisible();
  await expect(about.locator("[data-focus-card]")).toHaveCount(6);
  await expect(about.getByRole("link", { name: "0987 357 707" })).toBeVisible();
  await context.close();
});

test("Connect provides four accessible contact channels and keyboard navigation", async ({ page }) => {
  await page.goto("./#connect");
  const footer = page.locator("#connect");
  const links = footer.getByRole("link");
  await expect(links).toHaveCount(4);
  const expected = [
    "mailto:trankhang2856@gmail.com",
    "https://www.linkedin.com/in/ryan-tr/",
    "https://github.com/ryantr-statinops",
    "tel:+84987357707",
  ];
  for (let i = 0; i < expected.length; i++) {
    const link = links.nth(i);
    await expect(link).toHaveAttribute("href", expected[i]);
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    if (i === 1 || i === 2) {
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAccessibleName(/opens in a new tab/);
    }
  }
  await links.first().focus();
  await page.keyboard.press("Tab");
  await expect(links.nth(1)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(links.nth(2)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(links.nth(3)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(footer.getByRole("button", { name: "Scroll to top" })).toBeFocused();
});

test("Connect navigation, compact layout and Back to top work responsively", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1280, 768, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    if (width === 320) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Connect", exact: true }).click();
      await expect(page).toHaveURL(/#connect$/);
      await expect(page.locator("#connect-title")).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const top = page.getByRole("button", { name: "Scroll to top" });
      await top.focus();
      await page.keyboard.press("Enter");
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    } else {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact", exact: true }).click();
      await expect(page).toHaveURL(/#connect$/);
      await expect(page.locator("#connect-title")).toBeInViewport();
      expect((await page.locator("#connect-title").boundingBox())!.y).toBeGreaterThan(60);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.getByRole("button", { name: "Scroll to top" }).click();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    }
  }
});

test("Connect remains readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("./#connect");
  const footer = page.locator("#connect");
  await expect(footer.getByRole("heading", { name: "Let’s connect", exact: true })).toBeVisible();
  await expect(footer.getByRole("link")).toHaveCount(4);
  await expect(footer).toContainText("Have an ambitious idea, a research question");
  await context.close();
});

test("desktop navbar tracks sections and clears its highlight at the Hero", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const nav = page.getByRole("navigation", { name: "Primary" });
  const active = nav.locator('[aria-current="true"]');
  await expect(active).toHaveCount(0);
  for (const [label, id] of [["Experience", "about-me"], ["Projects", "projects"], ["Contact", "connect"]]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(active).toHaveCount(1);
    await expect(active).toHaveAttribute("data-nav-section", id);
  }
  await page.getByRole("button", { name: "Scroll to top" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(active).toHaveCount(0);
});

test("desktop project list scrolls within its box and matches the overview height", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#projects");
  const list = page.getByRole("navigation", { name: "Choose a project" });
  const panel = page.locator("#project-overview-panel");
  await expect(list).toBeVisible();
  const listBox = (await list.boundingBox())!;
  const panelBox = (await panel.boundingBox())!;
  expect(listBox.height).toBeCloseTo(panelBox.height, 0);
  expect(listBox.height).toBeLessThanOrEqual(480);
  expect(await list.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  const last = list.locator("[data-project-select]").last();
  const title = await last.locator("[data-project-title]").innerText();
  await last.focus();
  await page.keyboard.press("Enter");
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await expect(panel.getByRole("heading")).toHaveText(title);
  expect(await list.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
});

test("Floating contact controls allow expanding and collapsing contact options modal", async ({ page }) => {
  await page.goto("./");
  const trigger = page.getByRole("button", { name: "Work with me" });
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  // Click to open panel
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator("#floating-contact-panel");
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("heading", { name: "Work with me" })).toBeVisible();
  await expect(panel.getByRole("link", { name: /Send an Email/ })).toBeVisible();
  await expect(panel.getByRole("link", { name: /Connect on LinkedIn/ })).toBeVisible();

  // Press Escape to close
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();

  // Test tablet breakpoint (768px uses Desktop layout)
  await page.setViewportSize({ width: 768, height: 900 });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // Close via X button
  const closeBtn = panel.getByRole("button", { name: "Close contact options" });
  await closeBtn.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("mobile full-scroll keeps category tabs single-row, searches archive, and renders 6 focus cards", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./");

  // Header search button opens archive and focuses search input
  await page.getByRole("button", { name: "Search catalog" }).click();
  const searchInput = page.locator("#project-catalog-search");
  await expect(searchInput).toBeVisible();
  await expect(searchInput).toBeFocused();

  // Category tabs stay on a single row at 360px
  const tabRowCount = await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll("[data-project-category]"));
    return new Set(tabs.map((el) => Math.round(el.getBoundingClientRect().top))).size;
  });
  expect(tabRowCount).toBe(1);

  // Search filters projects and shows honest empty state on no match
  await searchInput.fill("xyznonexistentquery999");
  await expect(page.locator("[data-project-empty]")).toBeVisible();
  await searchInput.fill("");
  await expect(page.locator("[data-project-select]").first()).toBeVisible();

  // Current Focus renders only the 6 primary cards on mobile (no duplicate marquee items)
  const visibleFocusCount = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("[data-focus-grid] button"));
    return buttons.filter((el) => getComputedStyle(el).display !== "none").length;
  });
  expect(visibleFocusCount).toBe(6);

  // Mobile reveal sections become visible on scroll even with motion enabled
  await expect(page.locator("#main h1")).toBeVisible();
  await page.locator("#about-me").scrollIntoViewIfNeeded();
  await expect(page.locator("#about-me .reveal")).toHaveClass(/active/);
});

test("#activity renders live GitHub API events and falls back cleanly on 403", async ({ page }) => {
  await page.route("**/api.github.com/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: "999001",
          type: "PushEvent",
          repo: { name: "ryantr-statinops/live-e2e-repo" },
          payload: { ref: "refs/heads/e2e-branch" },
          created_at: new Date().toISOString(),
        },
      ]),
    });
  });

  await page.goto("./#activity");
  const activity = page.locator("#activity");
  await expect(activity).toContainText("ryantr-statinops/live-e2e-repo");
  await expect(activity).toContainText("Pushed to e2e-branch");

  await page.unroute("**/api.github.com/**");
  await page.route("**/api.github.com/**", async (route) => {
    await route.fulfill({
      status: 403,
      contentType: "application/json",
      body: JSON.stringify({ message: "API rate limit exceeded" }),
    });
  });

  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(activity).toContainText("Recent Activity");
  await expect(activity).not.toContainText("ryantr-statinops/live-e2e-repo");
  await expect(activity.locator("ul li").first()).toBeVisible();
});

test("resizing across 768px activates .reveal elements in mobile sections on scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("./");

  await page.setViewportSize({ width: 375, height: 812 });
  for (const selector of ["#projects", "#activity", "#about-me", "#connect"]) {
    const reveal = page.locator(`${selector} .reveal`).first();
    await expect(reveal).toBeAttached();
    await reveal.scrollIntoViewIfNeeded();
    await expect(reveal).toHaveClass(/active/);
  }
});
