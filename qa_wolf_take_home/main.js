// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {

  // Launch browser
  const browser = await chromium.launch({ headless: false });

  const context = await browser.newContext();
  const page = await context.newPage();

  const BASE_URL = "https://news.ycombinator.com/newest";
  const articles = [];

  try {

    // Go to Hacker News newest page
    await page.goto(BASE_URL, { waitUntil: "networkidle" });

    // Keep collecting articles until we have 100
    while (articles.length < 100) {

      const rows = await page.locator(".athing").evaluateAll((elements) => {

        return elements.map((el) => {

          // Get article id
          const id = el.getAttribute("id");

          // Get metadata row underneath article
          const subtextRow = el.nextElementSibling;

          // Find age element
          const ageElement = subtextRow.querySelector(".age");

          return {
            id,
            timestamp: ageElement
              ? ageElement.getAttribute("title")
              : null,
          };
        });
      });

      // Add rows into articles array
      articles.push(...rows);

      // Stop once we collected at least 100
      if (articles.length >= 100) {
        break;
      }

      // Go to next page
      const moreLink = page.locator(".morelink");

      await moreLink.click();

      // Wait for next page to load
      await page.waitForLoadState("networkidle");
    }

    // Keep only first 100
    const first100 = articles.slice(0, 100);

    console.log(`Collected ${first100.length} articles`);

    // Convert timestamps into Date objects
    const dates = first100.map(
      (article) => new Date(article.timestamp)
    );

    let isSorted = true;

    // Check newest -> oldest order
    for (let i = 0; i < dates.length - 1; i++) {

      const current = dates[i];
      const next = dates[i + 1];

      if (current < next) {

        console.log(`Sorting error at index ${i}`);

        isSorted = false;

        break;
      }
    }

    if (isSorted) {
      console.log(
        "SUCCESS: The first 100 articles are sorted from newest to oldest."
      );
    } else {
      console.log(
        "FAILURE: Articles are not sorted correctly."
      );
    }

  } catch (error) {

    console.error(
      "Error during test execution:",
      error
    );

  } finally {

    await browser.close();
  }
}

(async () => {
  await sortHackerNewsArticles();
})();