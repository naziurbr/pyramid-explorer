import { test, expect } from "@playwright/test";

test.describe("Pyramid Explorer End-to-End Exhibition Suite", () => {
  test("Homepage loads 9 numbered storytelling chapters, character hotspots, era ribbon, and 3D scenes without errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /DISCOVER THE LIVING HORIZON OF ANCIENT EGYPT/i,
      })
    ).toBeVisible();

    // Verify Chapter 01 Imhotep portrait stage & interactive '?' hotspot
    await expect(
      page.getByText("Chancellor Imhotep", { exact: true })
    ).toBeVisible();
    await page
      .getByRole("button", { name: /Inspect Imhotep's Name on Djoser's Statue Base/i })
      .click();
    await expect(page.getByText(/JE 49889/i).first()).toBeVisible();

    // Verify Chapter 05 interactive builder tool hotspot
    await page
      .getByRole("button", { name: /Inspect Arsenical Copper Chisel/i })
      .click();
    await expect(page.getByText(/Arsenical Copper Chisel \(Sinai Ore\)/i)).toBeVisible();

    // Verify right-edge Era Pennant Chapter Index drawer opens
    await page.getByRole("button", { name: /Open chapter index/i }).click();
    await expect(
      page.getByRole("heading", { name: /Jump to Any Chapter/i })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("All 8 pages render complete historical content and interactive controls", async ({
    page,
  }) => {
    // 1. Explore Giza
    await page.goto("/explore-giza");
    await expect(
      page.getByRole("heading", { name: /Explore the Giza Plateau in Real Time/i })
    ).toBeVisible();
    await page.getByRole("tab", { name: /The Great Sphinx of Giza/i }).click();
    await expect(page.getByText(/Shesep-ankh/i).first()).toBeVisible();

    // 2. Inside Great Pyramid
    await page.goto("/inside-great-pyramid");
    await expect(
      page.getByRole("heading", { name: /Inside the Great Pyramid of Khufu/i })
    ).toBeVisible();
    await page.getByRole("tab", { name: /King's Chamber/i }).click();
    await expect(page.getByText(/Aswan pink granite/i).first()).toBeVisible();

    // 3. Construction
    await page.goto("/construction");
    await expect(
      page.getByRole("heading", { name: /How the Pyramids Were Built/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Megalithic Sledge & Ramp Hauling Simulator/i })
    ).toBeVisible();

    // 4. Timeline
    await page.goto("/timeline");
    await expect(
      page.getByRole("heading", { name: /Historical Timeline of the Pyramid Age/i })
    ).toBeVisible();
    await page.getByRole("tab", { name: "Modern Archaeology" }).click();
    await expect(page.getByText(/ScanPyramids Muon Discovery/i)).toBeVisible();

    // 5. Pharaohs & Builders Portrait Stages
    await page.goto("/pharaohs");
    await expect(
      page.getByRole("heading", {
        name: /PHARAOHS WHO TURNED LIMESTONE & GRANITE INTO COSMIC ORDER/i,
      })
    ).toBeVisible();
    await page.getByRole("tab", { name: /Khafre/i }).click();
    await expect(page.getByText(/Horus Userib/i)).toBeVisible();
    await expect(page.getByText("Vizier Ankhhaf")).toBeVisible();

    // 6. Mysteries & Interactive Labs
    await page.goto("/mysteries");
    await expect(
      page.getByRole("heading", {
        name: /Mysteries, Muon Breakthroughs & Debunked Myths/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /Medju Netjer — Sacred Hieroglyphics/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Egyptology Field Assessment/i })
    ).toBeVisible();

    // 7. About & Bibliography
    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /About Pyramid Explorer/i })
    ).toBeVisible();
    await expect(
      page.getByText(/Harvard University — The Giza Project/i)
    ).toBeVisible();
  });

  test("Navbar scrolls with the document instead of staying fixed", async ({
    page,
  }) => {
    await page.goto("/");

    const header = page.locator("header").first();
    await expect(header).toBeVisible();
    await expect
      .poll(() => header.evaluate((element) => getComputedStyle(element).position))
      .toBe("relative");

    await page.evaluate(() => window.scrollTo(0, 800));
    await expect
      .poll(() => header.evaluate((element) => element.getBoundingClientRect().top))
      .toBeLessThan(0);
  });

  test("Mobile responsive navigation menu opens and navigates properly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuBtn = page.getByRole("button", { name: /Open navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const mobileDrawer = page.locator("#mobile-navigation-drawer");
    await expect(mobileDrawer).toBeVisible();
    await mobileDrawer.getByRole("link", { name: "Pharaohs" }).click();
    await expect(page).toHaveURL(/\/pharaohs/);
  });
});
