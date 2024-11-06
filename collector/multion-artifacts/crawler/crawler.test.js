const fs = require("fs");
const { chromium } = require("playwright");
const path = require("path");
const assert = require("assert");

const { getTestingScript } = require("@multi-on/multion-sdk/mockBrowser");
const { process_page } = require("@src/browser/crawl");
const logger = require("@src/logger");

const overwriteOutputFiles = false; // Set this to true to overwrite all output files

async function crawlPage(filePath) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  await context.addInitScript(getTestingScript());
  const page = await context.newPage();

  const fileUrl = `file://${filePath}`;
  await page.goto(fileUrl);

  let pageContent = await page.evaluate(async () => {
    let crawledContent = Crawl(
      document,
      window,
      null,
      true,
      window.NodeFilter,
      true,
    );
    let [dom, active_elements, modal_elements, node_dict, link_dict] =
      crawledContent;

    const { isAtTop, isAtBottom } = checkScrollPosition();
    return [
      [dom, active_elements, modal_elements, link_dict],
      [isAtTop, isAtBottom],
    ];
  });

  let [dom, active_elements, modal_elements, link_dict] = pageContent[0];
  let [isAtTop, isAtBottom] = pageContent[1];

  const elements = [
    dom,
    active_elements,
    modal_elements,
    link_dict,
    "https://www.google.com",
    isAtTop,
    isAtBottom,
  ];
  let browser_state = process_page(elements);

  await browser.close();
  return browser_state;
}

function getAllHtmlFiles(dir) {
  let results = [];
  let queue = [dir];

  while (queue.length > 0) {
    const currentDir = queue.shift();
    const list = fs.readdirSync(currentDir);
    let hasPageHtml = false;

    let subDirs = [];
    for (const file of list) {
      const filePath = path.resolve(currentDir, file);
      const stat = fs.statSync(filePath);

      if (stat && stat.isDirectory()) {
        subDirs.push(filePath);
      } else if (file === "page.html") {
        hasPageHtml = true;
      }
    }

    if (hasPageHtml) {
      results.push(currentDir);
    } else {
      queue = queue.concat(subDirs);
    }
  }

  return results;
}

describe("Crawler tests", () => {
  test("crawl all pages", async () => {
    const pagesDir = path.join(__dirname, "pages");
    const htmlFiles = getAllHtmlFiles(pagesDir);

    for (const dirPath of htmlFiles) {
      const htmlFilePath = path.join(dirPath, "page.html");

      const { dom, link_dict, active_elements, browserState } =
        await crawlPage(htmlFilePath);
      const relativeDirPath = path.relative(__dirname, dirPath);
      logger.info(`Processing directory: ${relativeDirPath}`);
      const outputDir = path.join(dirPath, "output");

      const domPath = path.join(outputDir, "dom.html");
      const linkDictPath = path.join(outputDir, "link_dict.json");
      const activeElementsPath = path.join(outputDir, "active_elements.txt");

      if (overwriteOutputFiles) {
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir);
        }
        fs.writeFileSync(domPath, dom.replace(/\\n/g, "\n"));
        fs.writeFileSync(linkDictPath, JSON.stringify(link_dict, null, 2));
        fs.writeFileSync(
          activeElementsPath,
          JSON.stringify(active_elements, null, 2),
        );
      } else {
        assert.strictEqual(
          fs.readFileSync(domPath, "utf8"),
          dom.replace(/\\n/g, "\n"),
          "DOM content does not match",
        );
        assert.strictEqual(
          fs.readFileSync(linkDictPath, "utf8"),
          JSON.stringify(link_dict, null, 2),
          "Link dictionary does not match",
        );
        assert.strictEqual(
          fs.readFileSync(activeElementsPath, "utf8"),
          JSON.stringify(active_elements, null, 2),
          "Active elements do not match",
        );
      }
    }
  });

  test("overwriteOutputFiles should be false", () => {
    assert.strictEqual(
      overwriteOutputFiles,
      false,
      "overwriteOutputFiles is not false",
    );
  });
});
