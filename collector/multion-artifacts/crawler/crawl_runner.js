import { Crawl, getActiveScrollPosition, MODAL_WEBSITES} from "./crawler.js"
import { JSDOM } from "jsdom";
import fs from "fs";
import path from "path";

/**
 * Post-processes the crawl result.
 *
 * For modal websites:
 * - If a modal is in the viewport, only crawl modal elements.
 * - Otherwise, crawl the rest of the page and add 'active' to the top of the DOM string.
 *
 * Adds 'scroll up' and 'scroll down' to the top and bottom of the DOM string if not at the top or bottom respectively.
 *
 * @param {Object} params - The parameters object.
 * @param {Array} params.dom - The DOM elements.
 * @param {Array} params.active_elements - The active elements.
 * @param {Array} params.modal_elements - The modal elements.
 * @param {Object} params.boundingBoxes_dict - Dictionary of bounding boxes for elements.
 * @returns {Object} The processed crawl result.
 */
function postProcessCrawlResult({
  window,
  document,
  dom,
  active_elements,
  modal_elements,
  boundingBoxes_dict,
  link_dict,
}) {
  let elements = dom;
  let isAtTop, isAtBottom;

  if (modal_elements.length > 0) {
    elements = modal_elements;
    [isAtTop, isAtBottom] = getActiveScrollPosition(
      modal_elements[0],
      window,
      document,
    );
  } else {
    elements = modal_elements.concat(active_elements, dom);
    [isAtTop, isAtBottom] = getActiveScrollPosition(window, window, document);
  }

  if (!isAtTop) {
    elements.unshift("<scroll up>");
  }
  if (!isAtBottom) {
    elements.push("<scroll down>");
  }

  let dom_string = elements.join("\n");

  return {
    active_elements: active_elements,
    modal_elements: modal_elements,
    bounding_boxes: boundingBoxes_dict,
    document_elements: dom,
    link_dict: link_dict,
  };
}

function runCrawlerTests(htmlFilePath, outputFilePath) {
  let document, window;

  try {
    const html = fs.readFileSync(htmlFilePath, "utf8");
    const html_dom = new JSDOM(html, {
      runScripts: "outside-only",
      resources: "usable",
      pretendToBeVisual: true,
    });
    document = html_dom.window.document;
    window = html_dom.window;
  } catch (error) {
    console.error("Error parsing HTML:", error.message);
    return; // Exit the function if parsing fails
  }

  global.Node = window.Node;
  global.Element = window.Element;
  global.NodeFilter = window.NodeFilter;

  let page_content = Crawl(
    document,
    window,
    null,
    false,
    null,
    true,
  );

  let [dom, active_elements, modal_elements, node_dict, link_dict] =
    page_content;

  dom = dom.map((element) =>
    element.replace(/\s{2,}/g, " ").replace(/\t/g, " "),
  );
  active_elements = active_elements.map((element) =>
    element.replace(/\s{2,}/g, " ").replace(/\t/g, " "),
  );
  modal_elements = modal_elements.map((element) =>
    element.replace(/\s{2,}/g, " ").replace(/\t/g, " "),
  );

  let boundingBoxes_dict = {};

  const outputContent = postProcessCrawlResult({
    window,
    document,
    dom,
    active_elements,
    modal_elements,
    boundingBoxes_dict,
    link_dict,
  });

  // Ensure the output file path is valid
  if (
    fs.existsSync(outputFilePath) &&
    fs.lstatSync(outputFilePath).isDirectory()
  ) {
    console.error(
      `Error: ${outputFilePath} is a directory, not a file. Please specify a file path.`,
    );
    return;
  }

  // If outputFilePath is a directory, append a default filename
  if (fs.lstatSync(outputFilePath).isDirectory()) {
    outputFilePath = path.join(outputFilePath, "result.json");
  }

  // Write the results directly to the JSON file
  fs.writeFileSync(
    outputFilePath,
    JSON.stringify(outputContent, null, 2),
    "utf8",
  );

  console.log(`Output has been written to ${outputFilePath}`);
}

// Check for command-line arguments
const args = process.argv.slice(2);

if (args.length < 2) {
  console.error("Usage: node crawl_runner.js <htmlFilePath> <outputFilePath>");
  process.exit(1);
}

const htmlFilePath = args[0];
const outputFilePath = args[1];

// Call the function to run the tests
runCrawlerTests(htmlFilePath, outputFilePath);
