// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {
  // launch browser
  const browser = await chromium.launch({ headless: false });//true means it runs invisibly in the backgorund - false makes it so it pops up and does it where u can see
  const context = await browser.newContext();
  const page = await context.newPage();// opens up a new browser page
  const BASE_URL = "https://news.ycombinator.com/newest";
  const articles = [];




  try {
    await page.goto(BASE_URL, { waitUntil: 'networkidle'}); //wait until page finishes loading/wait until network requests calm down
    while(articles.length < 100){
      const rows = await page.locator('.athing').evaluateAll((elements) => {
        return elements.map((el) => { //when u return a map u are returning a new array - map always returns an array
          const id = el.getAttribute('id'); //getting the id attribute from this element and storing it in id

        const subtextRow = el.nextElementSibling; //gets the next HTML element on the same level 
        //so i start at <tr> with the athing class then i go to <tr> with the subtext class
         
        const ageElement = subtextRow.querySelector('.age'); // find the first element with class .age inside elements
        //locator and query selector are both used to find elements but in different contexts
        //querySel is used when directly workinhg w/ HTML elements in javascript
        //locator is from playright - its not the actual element but a smart reference that knows how to find this element later

        return {
          id,
          timestamp: ageElement ? ageElement.getAttribute('title') : null,
          //understand how the id and the timestamp are apart of the rows in the array
        };
      });
    });

    articles.push(...rows);//gets pushed into articles 1 by 1 internally

        //the main reason why we set up teh age elements is the make sure we only get the title from those classes
        //use the operator to also get this
        //im using brackets for this return because im returning multiple things

       
      //find elements matching this  selector - locator
      // take all the ,atching elements and runthem inside the browser - evaluteAll

      if (articles.length >= 100){
        break;
      }

      const morelink = page.locator('.morelink'); //class of button
      await morelink.click();
      await page.waitForLoadState('networkidle'); // waits for new page to load

    }

      const first100 = articles.slice(0, 100);
      

      const dates = first100.map((article) => new Date(article.timestamp));

      let isSorted = true;

      for(let i = 0; i < dates.length - 1; i++){
        const current = dates[i];
        const next = dates[i + 1];

        if(current < next){
          console.log(`Sorting error at index ${i}`);
          isSorted = false;
          break;
        }

      }

        if (isSorted) {
      console.log('SUCCESS: The first 100 articles are sorted from newest to oldest.');
    } else {
      console.log('FAILURE: Articles are not sorted correctly.');
    }
  } catch (error) {
    console.error('Error during test execution:', error);
  } finally {
    await browser.close();
  }
}

(async () => {
  await sortHackerNewsArticles();
})();

