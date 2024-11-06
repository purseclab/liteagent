// let nodeEnv = process.env.NODE_ENV || "development";
// let DEBUG_TOOLS = nodeEnv.toLowerCase() === "production" ? false : true;
let is_remote = false;
function debug_console_log(...args) {
  if (is_remote) {
    console.log(...args);
  }
}

// ANCESTRY DICTS + CONSTANTS------------------------------------------------------
let line_ancestry = {};
let li_ancestry = {};
let pdf_ancestry = {};
let windowObj = null;
let ElementObj = null;
let init_overleaf = false;
const HIDE_NOT_IN_VIEWPOINT = true;
const HIDE_ARIA_HIDDEN = true;

let black_listed_elements = new Set([
  "html",
  "head",
  "title",
  "meta",
  // 'iframe',
  "body",
  "script",
  "style",
  "path",
  // "svg",
  "br",
  "::marker",
  "#comment",
  "code",
  "noscript",
]);

const SPECIAL_WEBSITES = {
  "www.ubereats.com": {
    modal: ["cart", "aside"],
  },
  "www.zillow.com": {
    modal: ["layout-container-desktop"],
  },
  "www.amazon.com": {
    modal: ["hmenu-container"],
  },
};

function getScrollableParent(element) {
  let currentElement = element;

  while (currentElement && currentElement !== document.body) {
    const overflowY = windowObj.getComputedStyle(currentElement).overflowY;
    debug_console_log("Current Element", currentElement);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      currentElement.scrollHeight > currentElement.clientHeight
    ) {
      return currentElement;
    }
    currentElement = currentElement.parentElement;
  }

  return window;
}

// const { debug_console_log } = debugUtils;
function checkScrollPosition(element = window) {
  try {
    if (typeof window === "undefined") {
      // Return a default value
      return [false, false];
    }
    const isWindow = element === window;

    const scrollTop = isWindow
      ? window.scrollY || document.documentElement.scrollTop
      : "scrollTop" in element
        ? element.scrollTop
        : 0;
    const scrollHeight = isWindow
      ? document.documentElement.scrollHeight
      : "scrollHeight" in element
        ? element.scrollHeight
        : 0;
    const clientHeight = isWindow ? window.innerHeight : element.clientHeight;

    const isAtTop = scrollTop === 0;
    const isAtBottom = Math.ceil(scrollTop + clientHeight) >= scrollHeight;

    return [isAtTop, isAtBottom];
  } catch (error) {
    console.error("Error checking scroll position:", error);
    return [false, false];
  }
}

function getActiveScrollPosition(scrollElement) {
  if (typeof window === "undefined") {
    // Return a default value or throw an error
    return [false, false];
  }

  try {
    let activeElement = document.activeElement;
    debug_console_log("active scroll elements", activeElement);
    debug_console_log("scrollable element", scrollElement);

    if (activeElement && activeElement.tagName.toLowerCase() === "iframe") {
      if (scrollElement && scrollElement.tagName.toLowerCase() !== "iframe") {
        activeElement = scrollElement;
      } else {
        activeElement = document.body;
      }
    } else if (!activeElement || isTextElement(activeElement)) {
      activeElement = document.body;
    }

    debug_console_log("active element", activeElement, document.body);
    const isBody = activeElement === document.body;
    debug_console_log("isBody scroll element", isBody);
    const scrollableElement = isBody
      ? window
      : getScrollableParent(activeElement, document);
    return checkScrollPosition(scrollableElement, document);
  } catch (error) {
    debug_console_log("Error in getActiveScrollPosition:", error);
    // Fallback to a default scroll position check if there's an error
    return [false, false];
  }
}

function isTextElement(element) {
  const tagName = element.tagName.toLowerCase();
  return ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "li", "td"].includes(
    tagName,
  );
}

function isElementNode(node) {
  return node && node.nodeType === Node.ELEMENT_NODE;
}

function isModalOrOverlay(node_name, element_attributes, window = windowObj) {
  if (!node_name) return false;

  if (node_name === "modal" || element_attributes["aria-modal"] === "true") {
    return true;
  }

  if (node_name === "dialog" || element_attributes["role"] === "dialog") {
    return true;
  }

  if (window.location.hostname in SPECIAL_WEBSITES) {
    const modal_values = SPECIAL_WEBSITES[window.location.hostname]["modal"];
    for (const value of modal_values) {
      if (
        Object.values(element_attributes).includes(value) ||
        node_name === value
      ) {
        return true;
      }
    }
  }
  return false;
}

function formatLink(link) {
  if (typeof window === "undefined") {
    return null;
  }
  if (!window.location || !window.location.hostname) {
    return null;
  }
  const hostname = windowObj.location.hostname;
  if (!link || link.trim() === "" || link.startsWith("javascript")) {
    return null;
  }

  let formattedLink = link.trim();

  // Handle relative URLs

  try {
    if (formattedLink.startsWith("#")) {
      formattedLink = new URL(formattedLink, window.location.href).toString();
    } else if (formattedLink.startsWith("//")) {
      formattedLink = formattedLink.replace(/^\/\//, "https://");
    } else if (
      !formattedLink.startsWith("http") &&
      !formattedLink.startsWith("https") &&
      !formattedLink.startsWith("data:") &&
      !formattedLink.startsWith("www.") &&
      !formattedLink.startsWith("mailto:")
    ) {
      formattedLink = new URL(formattedLink, `https://${hostname}`).toString();
    }

    const url = new URL(formattedLink);

    // Avoid duplicate hostnames
    if (url.hostname === hostname && url.pathname.startsWith(`/${hostname}`)) {
      url.pathname = url.pathname.substring(hostname.length + 1);
    }

    // Remove unnecessary slashes
    url.pathname = url.pathname.replace(/\/+/g, "/");

    // Remove trailing slash for root path
    if (url.pathname === "/") {
      url.pathname = "";
    }

    return url.toString();
  } catch (error) {
    return null;
  }
}

// HASH TREE FUNCTIONS---------------------------------------------------------------
function add_to_hash_tree(hash_tree, tag, node_name, current_node) {
  /**  Adds a node to the hash tree, which is used to determine if a node is a descendant of an anchor or button.
   *
   * @param {Object} hash_tree - The hash tree to add the node to.
   * @param {String} tag - The tag to search for indicating anchor or button.
   * @param {String} node_name - The name of the node to add to the hash tree.
   * @param {Object} current_node - The current node to add to the hash tree.
   */

  // debug_console_log('Adding to hash tree', tag, node_name, multion_uuid(current_node), current_node)
  if (!current_node) {
    debug_console_log("Attempted to add undefined node to hash tree");
    return [false, null];
  }

  if (multion_uuid(current_node) in hash_tree) {
    return hash_tree[multion_uuid(current_node)];
  }

  let node_parent = current_node.parentNode;

  if (
    !(multion_uuid(node_parent) in hash_tree) &&
    node_parent &&
    node_parent.nodeName
  ) {
    let parent_name = node_parent.nodeName.toLowerCase();
    add_to_hash_tree(hash_tree, tag, parent_name, node_parent);
  }

  let parent_result = hash_tree[multion_uuid(node_parent)] || [false, null];
  let [is_parent_desc_anchor, anchor_node] = parent_result;

  const element_attributes = isElementNode(current_node)
    ? find_attributes(current_node.attributes, [
        "id",
        "role",
        "href",
        "contenteditable",
        "aria-modal",
        "data-test",
        "data-testid",
        "aria-label",
        "title",
        "aria-hidden",
      ])
    : {};

  // even if the anchor is nested in another anchor, we set the "root" for all descendants to be ::Self
  let value = [false, null];

  if (tag === "z_index") {
    if (!isElementNode(current_node)) {
      const parentValue = hash_tree[multion_uuid(node_parent)];
      value = [parentValue[0], parentValue[1]];
    } else {
      const style = windowObj?.getComputedStyle(current_node);
      const currentZIndex = style.getPropertyValue("z-index");

      if (currentZIndex && currentZIndex !== "auto") {
        value = [parseInt(currentZIndex, 10), current_node];

        // If the z-index is a number and is the maximum possible value
        if (value[0] === 2147483647) {
          if (
            "id" in current_node &&
            current_node.id !== "multion-root-123098"
          ) {
            debug_console_log("Got max z-index", tag, current_node);
            // Set the z-index to a lower value
            current_node.style.zIndex = value[0] - 1;
            const style = windowObj?.getComputedStyle(current_node);
            const currentZIndex = style.getPropertyValue("z-index");

            debug_console_log(
              "lowered z-index",
              tag,
              current_node,
              currentZIndex,
            );
          }
        }
      } else {
        const parentValue = hash_tree[multion_uuid(node_parent)];
        value = [parentValue[0], parentValue[1]];
      }
    }
  } else if (
    node_name === tag ||
    element_attributes["role"] === tag ||
    (tag === "contenteditable" &&
      element_attributes["contenteditable"] === "true") ||
    (tag === "modal" && isModalOrOverlay(node_name, element_attributes))
  ) {
    // if the current node is an anchor without a href, then ignore
    if (tag === "a" && !("href" in element_attributes)) {
      value = [false, null];
    } else {
      value = [true, current_node];
    }
  } else if (is_parent_desc_anchor) {
    // if the current node is not a text node for a span ancestor, then ignore
    if (
      (tag === "span" || tag === "p") &&
      node_name !== "#text" &&
      node_name !== "b" &&
      node_name !== "i" &&
      node_name !== "u" &&
      node_name !== "em" &&
      node_name !== "strong" &&
      node_name !== "code"
    ) {
      value = [false, null];
    } else {
      // reuse the parent's anchor_id (which could be much higher in the tree)
      value = [true, anchor_node];
    }
    // debug_console_log('tag', tag, anchor_node)
  } else {
    value = [false, null];
  }

  hash_tree[multion_uuid(current_node)] = value;
  return value;
}

function add_to_hash_tree_with_cond(hash_tree, current_node, cond) {
  /**  Adds a node to the hash tree, which is used to determine if a node is a descendant of an anchor or button.
   *
   * @param {Object} hash_tree - The hash tree to add the node to.
   * @param {Object} current_node - The current node to add to the hash tree.
   * @param {Boolean} cond - The condition to add to the hash tree.
   */

  if (multion_uuid(current_node) in hash_tree) {
    return hash_tree[multion_uuid(current_node)] || [false, null];
  }

  let node_parent = current_node.parentNode;

  if (!(multion_uuid(node_parent) in hash_tree)) {
    if (node_parent) {
      add_to_hash_tree_with_cond(hash_tree, node_parent, cond);
    }
  }

  let parent_result = hash_tree[multion_uuid(node_parent)] || [false, null];
  let [is_parent_desc_anchor, anchor_node] = parent_result;

  // even if the anchor is nested in another anchor, we set the "root" for all descendants to be ::Self
  let value = [false, null]; // Default value

  if (cond(current_node)) {
    value = [true, current_node];
  } else if (is_parent_desc_anchor) {
    value = [true, anchor_node];
  }

  hash_tree[multion_uuid(current_node)] = value;
  return value;
}

// ATTRIBUTE FUNCTIONS-----------------------------------------------------------------
function get_attribute(node, key) {
  if (!node.attributes) return null;

  for (const attr of node.attributes) {
    if (attr.name === key) {
      return attr.value;
    }
  }
  return null;
}

function find_attributes(attributes, keys) {
  let values = {};

  if (!attributes) return values;

  for (const attr of attributes) {
    let key = attr.name;
    let value = attr.value;

    if (keys.includes(key)) {
      values[key] = value;
      keys.splice(keys.indexOf(key), 1);

      if (keys.length === 0) {
        return values;
      }
    }
  }

  return values;
}

// RANDOM HELPERS-----------------------------------------------------------------
function multion_uuid(node) {
  let has_id = node.multion_idx !== undefined ? true : false;
  if (!has_id) {
    console.error("Node has no ID:", node, node.multion_idx);
  }
  return node.multion_idx;
}

// Function to get the XPath of an element
function getElementXPath(element) {
  if (typeof document === "undefined") {
    return "";
  }
  if (element.id !== "") {
    return `id("${element.id}")`;
  }
  if (element === document.body) {
    return element.tagName;
  }
  let ix = 0;
  const siblings = element.parentNode.childNodes;
  for (let i = 0; i < siblings.length; i++) {
    const sibling = siblings[i];
    if (sibling === element) {
      return `${getElementXPath(element.parentNode)}/${element.tagName}[${
        ix + 1
      }]`;
    }
    if (isElementNode(sibling) && sibling.tagName === element.tagName) {
      ix++;
    }
  }
}

function saveCanvas(canvas, savePath) {
  const buffer = canvas.toBuffer("image/png");
  fs.writeFileSync(savePath, buffer);
}

function init_line_ancestry(root_node) {
  debug_console_log("Overleaf parser loaded");
  line_ancestry[multion_uuid(root_node)] = [false, null];
  li_ancestry[multion_uuid(root_node)] = [false, null];
  pdf_ancestry[multion_uuid(root_node)] = [false, null];

  init_overleaf = true;
}

// SPECIFIC PARSERS -----------------------------------------------------------------
function parse_overleaf(node_name, currentNode, element_node_value) {
  // check if DOM node has class cm-line
  function cond_line(node) {
    return node.classList && node.classList?.contains("cm-line");
  }

  function cond_li(node) {
    return node.nodeName.toLowerCase() === "li";
  }

  function cond_pdf(node) {
    return node.classList && node.classList?.contains("pdfViewer");
  }

  if (!init_overleaf) {
    debug_console_log("Overleaf parser not loaded");
    return element_node_value;
  }

  // check if is descendant of cm-line using hashtree
  const [has_ancestor_line, line_node] = add_to_hash_tree_with_cond(
    line_ancestry,
    currentNode,
    cond_line,
  );

  // check if is descendant of li using hashtree
  const [has_ancestor_li, li_node] = add_to_hash_tree_with_cond(
    li_ancestry,
    currentNode,
    cond_li,
  );

  // check if is descendant of pdf using hashtree
  const [has_ancestor_pdf, pdf_node] = add_to_hash_tree_with_cond(
    pdf_ancestry,
    currentNode,
    cond_pdf,
  );

  if (has_ancestor_line) {
    debug_console_log("Is line parent", cond_line(currentNode), currentNode);
  }

  if (cond_line(currentNode)) {
    // keep self if is cm-line
    return currentNode.innerText;
  } else if (cond_li(currentNode)) {
    // keep self if is descendant of li
    return currentNode.innerText;
  } else if (has_ancestor_line | has_ancestor_li | has_ancestor_pdf) {
    return "multion_skip";
  } else {
    return element_node_value;
  }
}

function parse_amazon(
  node_name,
  currentNode,
  element_node_value,
  has_aria_hidden,
) {
  // handle the "place your order" button with hidden text
  if (currentNode.name === "placeYourOrder1") {
    element_node_value = "place your order";
    debug_console_log(
      "Found place your order button!, ",
      currentNode,
      element_node_value,
      node_name,
    );
    has_aria_hidden = false;
  } else if (
    "id" in currentNode &&
    currentNode.id.includes("native_dropdown_selected_size_name")
  ) {
    has_aria_hidden = false;
  }
  return [element_node_value, has_aria_hidden];
}

// CONVERT NODE (USED IN CRAWL AND OTHER)
function convert_name(node_name, has_click_handler = false) {
  if (node_name === "a") {
    return "link";
  }
  if (node_name === "input" || node_name === "textarea") {
    return "input";
  }
  if (node_name === "select") {
    return "select";
  }
  // if (node_name === "span") {
  //   return "textarea";
  // }
  if (node_name === "img") {
    return "img";
  }
  if (node_name === "li") {
    return "li";
  }
  // if (node_name === "button") {  // found pages that needed this quirk
  //     return "button";
  if (node_name === "button" || node_name == "option" || has_click_handler) {
    // found pages that needed this quirk
    return "button";
  } else {
    return "text";
  }
}

// CRAWL ----------------------------------------------------------------------
function Crawl(
  document,
  windowParam,
  specific_element = null,
  hide_not_in_viewpoint = HIDE_NOT_IN_VIEWPOINT,
  customNodeFilter = null,
  hide_aria_hidden = HIDE_ARIA_HIDDEN,
) {
  // SETTING UP VALUES FOR WINDOW AND ELEMENT IF RUNNING ON NODE
  try {
    ElementObj = document;
  } catch {
    ElementObj = windowParam.document;
  }

  try {
    windowObj = window;
  } catch {
    windowObj = windowParam;
  }

  const page_element_buffer = {};
  let child_nodes = {};
  let elements_in_view_port = [];

  // CRAWLER HELPERS-------------------------------------------
  function isElementInViewport(node) {
    // check if getBoundingClientRect is supported
    if (!("getBoundingClientRect" in node)) {
      // debug_console_log(
      //   "getBoundingClientRect not supported",
      //   node,
      //   node.nodeName.toLowerCase()
      // );
      return false;
    }

    var rect = node.getBoundingClientRect();

    var windowHeight =
      windowParam?.innerHeight || document.documentElement.clientHeight;
    var windowWidth =
      windowParam?.innerWidth || document.documentElement.clientWidth;

    // Check if at least half of the element is in the viewport
    const isIn =
      rect.top + rect.height / 2 >= 0 &&
      rect.left + rect.width / 2 >= 0 &&
      rect.bottom - rect.height / 2 <= windowHeight &&
      rect.right - rect.width / 2 <= windowWidth;

    const isVisible = rect.width > 0 && rect.height >= 0;
    // return isVisible;
    return isIn && isVisible;
  }

  function isHidden(element) {
    if (!isElementNode(element)) {
      // debug_console_log("isHidden: not an element", element);
      return false;
    }

    var style = windowParam?.getComputedStyle(element);
    return style?.display === "none" || style?.visibility === "hidden";
  }

  function is_clickable(element) {
    // clickable
    if (!element || !element.nodeName) {
      return false;
    }
    if (element.nodeType === Node.TEXT_NODE) {
      return false;
    }

    if (
      element.getAttribute("onclick") != null ||
      element.getAttribute("href") != null ||
      element.getAttribute("role") === "button" ||
      element.getAttribute("role") === "listitem" ||
      element.getAttribute("role") === "menuitem" ||
      element.getAttribute("aria-haspopup") === "listbox" ||
      element.nodeName.toLowerCase() == "option" ||
      element.nodeName.toLowerCase() == "select"
    ) {
      return true;
    }
    return false;
  }

  /**
   * @param {Object} node - The node to check if it is part of an active element.
   */
  function is_active(node) {
    if (active_element === document || active_element === document.body) {
      return false;
    }

    // check if the node is focused
    const isFocused = document.querySelector(":focus") === node;

    // check if the node is hovered
    const isHovered = document.querySelector(":hover") === node;

    // check if the node is part of a modal overlay

    if (active_element.contains(node) || isFocused || isHovered) {
      return true;
    }
    return false;
  }

  function is_modal(node, element = null) {
    // check if the node is part of a modal overlay
    if (
      multion_uuid(node) in modal_ancestry &&
      modal_ancestry[multion_uuid(node)][0]
    ) {
      return true;
    }

    return false;
  }

  function init_ancestry(root_node) {
    try {
      anchor_ancestry[multion_uuid(root_node)] = [false, null];
      button_ancestry[multion_uuid(root_node)] = [false, null];
      option_ancestry[multion_uuid(root_node)] = [false, null];
      select_ancestry[multion_uuid(root_node)] = [false, null];
      contenteditable_ancestry[multion_uuid(root_node)] = [false, null];
      textarea_ancestry[multion_uuid(root_node)] = [false, null];
      para_ancestry[multion_uuid(root_node)] = [false, null];
      modal_ancestry[multion_uuid(root_node)] = [false, null];
      z_index_ancestry[multion_uuid(root_node)] = [false, null];
      li_ancestry[multion_uuid(root_node)] = [false, null]; // Initialize li ancestry for the root node
      input_ancestry[multion_uuid(root_node)] = [false, null];
      div_ancestry[multion_uuid(root_node)] = [false, null];

      aria_hidden_ancestry[multion_uuid(root_node)] = [false, null];
      init_line_ancestry(root_node);
    } catch (error) {
      debug_console_log("Error in init_ancestry:", error);
      debug_console_log("root_node:", root_node);
      debug_console_log("multion_uuid function:", multion_uuid);
    }
  }

  // GETTING ALL THE NODES-------------------------------------------
  function getDocumentNodes(root_node, idx = 0) {
    root_node.multion_idx = idx++;
    rootNodes.push(root_node);

    const defaultFilter = (node) =>
      !(
        node.nodeName && node.nodeName.toLowerCase() in black_listed_elements
      ) || !("id" in node && node.id === "multion-root-123098")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;

    const combinedFilter = customNodeFilter
      ? (node) => {
          const defaultResult = defaultFilter(node);
          return defaultResult === NodeFilter.FILTER_ACCEPT
            ? customNodeFilter(node)
            : defaultResult;
        }
      : defaultFilter;

    const treeWalker = document.createTreeWalker(
      root_node,
      NodeFilter.SHOW_ALL,
      { acceptNode: combinedFilter },
    );

    while (treeWalker.nextNode()) {
      var node = treeWalker.currentNode;
      node.multion_idx = idx++;
      if (node.nodeName === "IMG" && node.currentSrc) {
        node.src = node.currentSrc;
      }
      // debug_console_log("node", node.multion_idx);
      allNodes.push(node);
      // Perform your usual operations on the node here...

      // Check if the node has a shadow root
      if (node?.shadowRoot) {
        // debug_console_log("Found a shadow root!");
        // If so, manually recurse into the shadow root with a new TreeWalker
        idx = getDocumentNodes(node.shadowRoot, idx);
      }

      // Check if the node is an iframe
      if (node.tagName === "IFRAME") {
        try {
          if (new URL(node.src).origin !== windowParam.location.origin) {
            debug_console_log("Cross-origin iframe found");
            continue;
          }
          // debug_console_log("Found an iframe!");
          idx = getDocumentNodes(node.contentDocument.documentElement, idx);
        } catch (e) {
          debug_console_log("Cross-origin iframe found: " + e.message);
        }
      }
    }
    return idx;
  }

  let allNodes = [];
  let rootNodes = [];

  let root_node = document.documentElement;
  if (specific_element !== null) {
    debug_console_log("specific element", specific_element);
    root_node = specific_element;
  }
  root_node.multion_idx = 0;

  // Start the traversal with the document as the root node and 0 as the initial index
  getDocumentNodes(root_node, 0);

  let active_element = document.activeElement;

  let anchor_ancestry = {};
  let button_ancestry = {};
  let option_ancestry = {};
  let select_ancestry = {};
  let contenteditable_ancestry = {};
  let textarea_ancestry = {};
  let para_ancestry = {};
  let modal_ancestry = {};
  let z_index_ancestry = {};
  let aria_hidden_ancestry = {};
  let li_ancestry = {}; // Added new ancestry for li elements
  let input_ancestry = {};
  let div_ancestry = {};

  // init_ancestry is called on each root node
  for (let index = 0; index < rootNodes.length; index++) {
    init_ancestry(rootNodes[index]);
  }

  // ITERATING THROUGH THE NODES, ADDING TO ELEMENTS IN VIEW -------------------------------------------
  // THIS IS APPROX 400 LINES OF CODE

  for (let index = 0; index < allNodes.length; index++) {
    var currentNode = allNodes[index];

    currentNode.multion_node_label = -1;

    if (!currentNode || !currentNode.nodeName) {
      continue;
    }

    let node_name =
      (currentNode.nodeName && currentNode.nodeName.toLowerCase()) || "";

    let element_node_value = currentNode.nodeValue;
    let node_type = currentNode.nodeType;

    if (
      node_type === Node.DOCUMENT_FRAGMENT_NODE ||
      black_listed_elements.has(node_name) ||
      (node_type === Node.TEXT_NODE &&
        black_listed_elements.has(
          currentNode.parentNode.nodeName.toLowerCase(),
        ))
    ) {
      // debug_console_log("document fragment node", currentNode, index);
      continue;
      // debugger;
    }

    //  ADDITIONS TO HASH TREES HERE----------------
    const [has_ancestor_anchor, anchor_node] = add_to_hash_tree(
      anchor_ancestry,
      "a",
      node_name,
      currentNode,
    );
    const [has_ancestor_button, button_node] = add_to_hash_tree(
      button_ancestry,
      "button",
      node_name,
      currentNode,
    );
    const [has_ancestor_option, option_node] = add_to_hash_tree(
      option_ancestry,
      "option",
      node_name,
      currentNode,
    );
    const [has_ancestor_select, select_node] = add_to_hash_tree(
      select_ancestry,
      "select",
      node_name,
      currentNode,
    );
    // const [has_ancestor_contenteditable, contenteditable_node] = [false, null]
    let [has_ancestor_contenteditable, contenteditable_node] = add_to_hash_tree(
      contenteditable_ancestry,
      "contenteditable",
      node_name,
      currentNode,
    );

    const [has_ancestor_textarea, textarea_node] = add_to_hash_tree(
      textarea_ancestry,
      "span",
      node_name,
      currentNode,
    );

    const [has_ancestor_para, para_node] = add_to_hash_tree(
      para_ancestry,
      "p",
      node_name,
      currentNode,
    );

    const [z_index, z_index_node] = add_to_hash_tree(
      z_index_ancestry,
      "z_index",
      node_name,
      currentNode,
    );

    const [has_modal_ancestry, modal_node] = add_to_hash_tree(
      modal_ancestry,
      "modal",
      node_name,
      currentNode,
    );

    const [has_ancestor_li, li_node] = add_to_hash_tree(
      li_ancestry,
      "li",
      node_name,
      currentNode,
    );

    const [has_ancestor_input, input_node] = add_to_hash_tree(
      input_ancestry,
      "input",
      node_name,
      currentNode,
    );

    const [has_ancestor_div, div_node] = add_to_hash_tree(
      div_ancestry,
      "div",
      node_name,
      currentNode,
    );

    // check if is descendant of aria-hidden node
    let [has_aria_hidden, _] = add_to_hash_tree_with_cond(
      aria_hidden_ancestry,
      currentNode,
      (node) => get_attribute(node, "aria-hidden") === "true",
    );

    // CHECKING FOR CUSTOM DOMAINS-------------------------------------------
    // overleaf parser
    if (windowParam?.location.href.includes("overleaf.com")) {
      [has_ancestor_contenteditable, contenteditable_node] = [false, null];

      element_node_value = parse_overleaf(
        node_name,
        currentNode,
        element_node_value,
      );
      if (element_node_value === "multion_skip") {
        // debug_console_log('skipping node', currentNode, element_node_value, index);
        continue;
      }
    }

    // amazon parser
    if (windowParam?.location.href.includes("amazon.")) {
      [element_node_value, has_aria_hidden] = parse_amazon(
        node_name,
        currentNode,
        element_node_value,
      );
      // debug_console_log('amazon node', currentNode, element_node_value, index);
    }

    let checkedNode = currentNode;

    if (currentNode.nodeType === Node.TEXT_NODE) {
      // check parent node for visible
      checkedNode = currentNode.parentNode;
    }

    let partially_is_in_viewport = isElementInViewport(checkedNode);

    if (specific_element === null) {
      if (isHidden(checkedNode)) {
        continue;
      }
      const is_google_reservation =
        windowParam?.location.href.includes("/maps/reserve");

      const is_lyft_reservation =
        windowParam?.location.href.includes("lyft.com/concierge");

      if (hide_not_in_viewpoint && !partially_is_in_viewport) {
        if (!is_google_reservation) {
          continue;
        }
      }

      const conditionNotSkipGoogleFlights =
        currentNode.textContent.includes("Round trip") ||
        currentNode.textContent.includes("One way") ||
        currentNode.textContent.includes("Multi-city");

      // skip aria-hidden elements (but not images with srcs and alts)
      const isNeeded =
        node_name === "img" && currentNode.src && currentNode.alt;
      if (hide_aria_hidden && has_aria_hidden && !isNeeded) {
        if (
          !conditionNotSkipGoogleFlights &&
          !is_google_reservation &&
          !is_lyft_reservation
        ) {
          continue;
        }
      }

      // skip not available spots elements for restaurants
      if (is_google_reservation) {
        if (
          isElementNode(currentNode) &&
          currentNode.hasAttribute("disabled")
        ) {
          debug_console_log(
            "skipping node unavailable",
            currentNode,
            element_node_value,
            index,
          );
          continue;
          // this code is to skip the country code selection in the popup menu
        } else if (
          isElementNode(currentNode) &&
          currentNode.getAttribute("jsname") === "wQNmvb"
          // currentNode.getAttribute("aria-selected") === "false"
        ) {
          debug_console_log(
            "skipping node unavailable",
            currentNode,
            element_node_value,
            index,
          );
          continue;
          // this code is to skip the country code selection in the popup menu
        } else if (
          isElementNode(currentNode) &&
          currentNode.getAttribute("jsname") === "V67aGc" // remove button "Continue"
          // currentNode.getAttribute("aria-selected") === "false"
        ) {
          debug_console_log(
            "skipping node unavailable",
            currentNode,
            element_node_value,
            index,
          );
          continue;
        }
      }
    }

    let meta_data = new Set();

    // find the attributes of the element
    // inefficient to grab the same set of keys for kinds of objects but its fine for now
    let element_attributes = find_attributes(currentNode.attributes, [
      "id",
      "name",
      "type",
      "role",
      "href",
      "placeholder",
      "aria-label",
      "title",
      "alt",
      "disabled",
      "src",
      "data-test",
      "aria-hidden",
    ]);

    // keep icons, check if the element is an icon by checking if it has a class attribute
    if (node_name === "i") {
      element_attributes = find_attributes(currentNode.attributes, [
        "id",
        "name",
        "type",
        "role",
        "placeholder",
        "aria-label",
        "title",
        "alt",
        "class",
      ]);
    }

    const has_tag_ancestor =
      has_ancestor_anchor ||
      has_ancestor_button ||
      has_ancestor_option ||
      has_ancestor_select ||
      has_ancestor_contenteditable ||
      has_ancestor_textarea ||
      has_ancestor_li ||
      has_modal_ancestry ||
      has_ancestor_input ||
      has_ancestor_div;
    let ancestor_node = null;

    if (has_tag_ancestor) {
      if (has_ancestor_anchor) {
        ancestor_node = anchor_node;
      } else if (has_ancestor_button) {
        ancestor_node = button_node;
      } else if (has_ancestor_input) {
        ancestor_node = input_node;
      } else if (has_ancestor_option) {
        ancestor_node = option_node;
      } else if (has_ancestor_select) {
        ancestor_node = select_node;
      } else if (has_ancestor_contenteditable) {
        ancestor_node = contenteditable_node;
      } else if (has_ancestor_textarea) {
        ancestor_node = textarea_node;
      } else if (has_ancestor_div) {
        ancestor_node = div_node;
      } else if (has_ancestor_li) {
        ancestor_node = li_node;
      } else if (has_ancestor_para) {
        ancestor_node = para_node;
      } else if (has_modal_ancestry) {
        ancestor_node = modal_node;
      }
    }

    // // ignore hidden fields to save token space
    // if (node_name === "input" && element_attributes["type"] === "hidden") {
    //   continue;
    // }

    let ancestor_list = null;
    if (has_tag_ancestor) {
      if (!(multion_uuid(ancestor_node) in child_nodes))
        child_nodes[multion_uuid(ancestor_node)] = [];
      ancestor_list = child_nodes[multion_uuid(ancestor_node)];
    }

    // store the id attribute of the element as html_id
    if (element_attributes["id"] !== undefined) {
      debug_console_log("element_attributes id :", element_attributes["id"]);
      element_attributes["html_id"] = element_attributes["id"];
      delete element_attributes["id"];
    }

    if (node_type === Node.TEXT_NODE && has_tag_ancestor) {
      const text = currentNode.nodeValue;
      if (text === "|" || text === "•") {
        continue;
      }
      // debug_console_log('Adding text', text, currentNode, ancestor_node, ancestor_list)
      ancestor_list.push({
        type: "type",
        value: text,
      });
    } else {
      if (
        (node_name === "input" && element_attributes["type"] === "submit") ||
        node_name === "button" ||
        element_attributes["role"] === "button" ||
        node_name === "option" ||
        element_attributes["role"] === "option"
      ) {
        node_name = "button";
        delete element_attributes["type"];
        if (element_attributes["role"] === "button") {
          delete element_attributes["role"]; // prevent [button ... (button)..]
        }
      } else if (
        node_name === "a" ||
        (node_name === "div" && element_attributes["role"] === "link") ||
        (node_name === "span" && element_attributes["role"] === "link")
      ) {
        node_name = "a";
        if (element_attributes["role"] === "link") {
          delete element_attributes["role"]; // prevent [link ... (link)..]
        }
      }

      for (const key of Object.keys(element_attributes)) {
        if (has_tag_ancestor) {
          ancestor_list.push({
            type: "attribute",
            key: key,
            value: element_attributes[key],
          });
        }

        meta_data.add([key, element_attributes[key]]);
      }
    }

    if (element_node_value === "|") {
      // commonly used as a seperator, does not add much context - lets save ourselves some token space
      continue;
    } else if (
      currentNode.nodeName.toLowerCase() === "input" &&
      !element_node_value
    ) {
      // debug_console_log('Got Input node: ', currentNode.value, currentNode);
      element_node_value = currentNode.value;
      if (element_attributes["type"] === "checkbox") {
        // debug_console_log('Got Input node: ', currentNode.value, currentNode);
        element_node_value = currentNode.checked ? "checked" : "unchecked";
      }
      if (element_attributes["type"] === "radio") {
        // debug_console_log('Got Input node: ', currentNode.value, currentNode);
        element_node_value = currentNode.checked ? "checked" : "unchecked";
      }
    } else if (
      element_attributes["role"] === "checkbox" &&
      !element_node_value
    ) {
      debug_console_log(
        "Got node with role checkbox: ",
        currentNode.value,
        currentNode,
      );
      element_node_value =
        currentNode.getAttribute("aria-checked") === "true"
          ? "checked"
          : currentNode.getAttribute("aria-checked") === "false"
            ? "unchecked"
            : currentNode.checked
              ? "checked"
              : "unchecked";
    } else if (contenteditable_node) {
      // debug_console_log(
      //   'Got contenteditable node: ',
      //   currentNode.textcontent,
      //   currentNode
      // );
      node_name = "input";
      element_node_value = currentNode.textcontent
        ? currentNode.textcontent
        : " ";
      meta_data.add(["aria-label", "Contenteditable Input"]);
    } else if (node_name === "textarea" && !element_node_value) {
      // debug_console_log('Got Input node: ', currentNode.value, currentNode);
      element_node_value = currentNode.value;
    } else if (node_name === "select" && !element_node_value) {
      // debug_console_log('Got Input node: ', currentNode.value, currentNode);
      // element_node_value = currentNode.value;
      element_node_value =
        currentNode.options && currentNode.selectedIndex >= 0
          ? currentNode.options[currentNode.selectedIndex].text
          : "";
    }

    // remove redudant elements
    if (
      has_tag_ancestor &&
      node_name !== "a" &&
      node_name !== "button" &&
      node_name !== "select" &&
      node_name !== "span" &&
      node_name !== "p" &&
      node_name !== "option" &&
      node_name !== "li" &&
      node_name !== "input" &&
      node_name !== "textarea" &&
      node_name !== "div" &&
      (node_name !== "img" || (node_name === "img" && !currentNode.src))
      // &&
      // windowParam.location.href.includes("google.com/travel")
    ) {
      if (currentNode !== contenteditable_node) {
        // Add label to skipped nodes to refer to the correct multion index node
        currentNode.multion_node_label = ancestor_node.multion_idx;
        continue;
      }
    }
    // handle case where we remove span nodes inside a contenteditable node
    if (has_ancestor_contenteditable && node_name === "span") {
      currentNode.multion_node_label = ancestor_node.multion_idx;
      continue;
    }

    if (node_name === "li") {
      // handle li nodes
      if (element_attributes["role"]) {
      } else if (windowParam?.location.href.includes("google.com/travel")) {
        // debug_console_log("keping li node for google flights");
      } else {
        currentNode.multion_node_label = ancestor_node.multion_idx;
        // continue;
      }
    }

    // for all kept nodes associate their multion index with the label
    currentNode.multion_node_label = currentNode.multion_idx;

    // if current_node has node_label -1 then it does not have an ancestor with a node_label
    // here we associate the current node with the closest child node

    // let elem_value = element_node_value;

    // [DIV] TODO: Check why did we add this? This seems to be breaking a lot of things in general
    // assigning the text content to the element if it is an inner node (not an outer div for example)
    // if (
    //   !elem_value &&
    //   currentNode.innerText === currentNode.innerHTML &&
    //   currentNode.innerText
    // ) {
    //   elem_value = currentNode.innerText;
    // }
    elements_in_view_port.push({
      node_id: multion_uuid(currentNode),
      // backend_node_id: backend_node_id[index],
      node_name: node_name,
      node_element: currentNode,
      node_value: element_node_value,
      node_meta: meta_data,
      is_clickable: is_clickable(currentNode),
      z_index: z_index,
    });
  }

  // lets filter further to remove anything that does not hold any text nor has click handlers + merge text from leaf#text nodes with the parent
  const elements_of_interest = [];
  const active_elements = [];
  const modal_elements = [];
  const node_dict = {};

  const link_dict = {}; // Added new dictionary for links
  const link_set = new Set(); // Added new set for links
  let link_counter = 0; // Added new counter for links

  let id_counter = 0;

  // Sort elements in descending order based on their z-index values.
  // Modals are prioritized and sorted separately.
  elements_in_view_port.sort((a, b) => {
    // Retrieve z-index values for both elements
    const aZIndex = a.z_index;
    const bZIndex = b.z_index;

    return bZIndex - aZIndex;
  });

  // ITERATING THROUGH ALL OF THE ELEMENTS IN VIEW PORT
  for (const element of elements_in_view_port) {
    const node_id = element.node_id;
    const node_name = element.node_name;
    const node_value = element.node_value;
    const is_clickable = element.is_clickable;

    if (
      typeof element?.node_element?.id === "string" &&
      element.node_element.id.includes("multion-")
    ) {
      // don't want to crawl any multiOn elems
      continue;
    }
    // let meta_data = element.node_meta;

    // convert the meta data to a string
    let meta_data = new Set(
      Array.from(element.node_meta).map(([entry_key, entry_value]) => {
        // for links lets save the href as a separate dictionary to save token space
        if (entry_key === "href" || entry_key === "src") {
          link_dict[link_counter] = formatLink(entry_value) || entry_value;
          link_set.add(entry_value);
          entry_value = `<link_${link_counter} (${link_dict[link_counter].slice(0, 50)})>`;
          link_counter += 1;
        }
        return `${entry_key}="${entry_value}"`;
      }),
    );

    let node = element.node_element;

    let inner_text = node_value ? `${node_value} ` : "";
    let meta = "";

    if (node_id in child_nodes) {
      for (const child of child_nodes[node_id]) {
        const entry_type = child.type;
        let entry_value = child.value;

        if (entry_type === "attribute") {
          let entry_key = child.key;

          // for links lets save the href as a separate dictionary to save token space
          // Addings image sources to this dictionary
          if (entry_key === "href" || entry_key == "src") {
            if (!link_set.has(entry_value)) {
              link_dict[link_counter] = formatLink(entry_value) || entry_value;
              link_set.add(entry_value);
              entry_value = `<link_${link_counter} (${link_dict[link_counter].slice(0, 50)})>`;
              link_counter += 1;
            } else {
              entry_key = null; // Remove href attribute
            }
          }

          if (entry_key) {
            meta_data.add(`${entry_key}="${entry_value}"`);
          }
        } else {
          inner_text += `${entry_value} `;
        }
      }
    }

    if (meta_data) {
      const meta_string = Array.from(meta_data).join(" ");
      meta = ` ${meta_string}`;
    }

    if (inner_text !== "") {
      inner_text = `${inner_text.trim()}`;
    }

    let converted_node_name = convert_name(node_name, is_clickable);

    if (converted_node_name == "input") {
      // Check if the input node has a placeholder attribute
      try {
        if (
          node.nodeType === Node.ELEMENT_NODE &&
          node.hasAttribute("placeholder") &&
          inner_text === ""
        ) {
          inner_text = node.getAttribute("placeholder");
        } else {
          // add a blank string text to empty input fields
          // debug_console_log("got empty input node", node, inner_text);
          inner_text = " ";
        }
      } catch (error) {
        inner_text = " "; // Fallback to empty string
      }
    }

    if (converted_node_name == "select" && inner_text === "") {
      // add a blank string text to empty select fields
      inner_text = " ";
    }

    // keep icons with no text
    if (node_name == "i" && inner_text === "") {
      // add a blank string text to empty input fields
      inner_text = " ";
    }

    // TODO: handle Input elements with type submit that have converted_node_name button

    // not very elegant, more like a placeholder
    if (
      (converted_node_name !== "button" || meta === "") &&
      converted_node_name !== "link" &&
      converted_node_name !== "input" &&
      converted_node_name !== "select" &&
      converted_node_name !== "img" &&
      converted_node_name !== "textarea" &&
      converted_node_name !== "option" &&
      // converted_node_name !== "li" && // Remove empty li nodes
      inner_text === ""
    ) {
      // assumes that the parent node is traversed before the child node
      node.multion_node_label = node.parentNode.multion_node_label;
      continue;
    }
    // use id_counter as well as multion_node_label
    element.node_element.id_counter = id_counter;

    // debug_console_log(converted_node_name)
    page_element_buffer[id_counter] = element;

    if (is_active(node)) {
      converted_node_name = "active-" + converted_node_name;
      add_node(
        active_elements,
        converted_node_name,
        id_counter,
        meta,
        inner_text,
      );
    } else if (is_modal(node)) {
      converted_node_name = "modal-" + converted_node_name;
      add_node(
        modal_elements,
        converted_node_name,
        id_counter,
        meta,
        inner_text,
      );
    } else {
      add_node(
        elements_of_interest,
        converted_node_name,
        id_counter,
        meta,
        inner_text,
      );
    }
    if (isElementNode(element.node_element)) {
      node.bbox = domRectToObject(element.node_element.getBoundingClientRect());
      node.xpath = getElementXPath(element.node_element);
    }
    node_dict[id_counter] = node;
    id_counter++;
  }

  return [
    elements_of_interest,
    active_elements,
    modal_elements,
    node_dict,
    link_dict,
  ];
}

function createNode(converted_node_name, id_counter, meta, inner_text) {
  if (inner_text !== "") {
    return `<${encode(
      converted_node_name,
    )} id=${id_counter}${meta}>${inner_text}/>`;
  } else {
    return `<${encode(converted_node_name)} id=${id_counter}${meta}/>`;
  }
}
// MORE HELPERS-------------------------------------------
function add_node(list, converted_node_name, id_counter, meta, inner_text) {
  const node = createNode(converted_node_name, id_counter, meta, inner_text);
  list.push(node);
}

function domRectToObject(domRect) {
  return {
    x: domRect.x,
    y: domRect.y,
    width: domRect.width,
    height: domRect.height,
    top: domRect.top,
    right: domRect.right,
    bottom: domRect.bottom,
    left: domRect.left,
  };
}

function encode(node_name) {
  if (node_name) {
    let isActive = node_name.startsWith("active-");
    let isModal = node_name.startsWith("modal-");
    node_name = isActive
      ? node_name.split("active-")[1]
      : isModal
        ? node_name.split("modal-")[1]
        : node_name;

    let encodedName;
    if (node_name == "img") {
      encodedName = "img";
    } else if (node_name == "li") {
      encodedName = "li";
    } else {
      encodedName = node_name.substring(0, 1);
    }

    if (isActive) {
      return "active-" + encodedName;
    } else if (isModal) {
      return "modal-" + encodedName;
    } else {
      return encodedName;
    }
  }
}

const MODAL_WEBSITES = [
  "www.uber.com",
  "www.ubereats.com",
  "www.doordash.com",
  "www.apartments.com",
  "www.zillow.com",
  "www.expedia.com",
  "www.airbnb.com",
];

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
 * @param {string} params.currentUrl - The current URL being crawled.
 * @returns {Object} The processed crawl result.
 */
function postProcessCrawlResult({
  dom,
  active_elements,
  modal_elements,
  boundingBoxes_dict,
  currentUrl,
  hide_not_in_viewpoint,
  link_dict,
}) {
  let elements = dom;
  let isAtTop, isAtBottom;
  const currentHostname = currentUrl ? new URL(currentUrl).hostname : "";
  const isModalWebsite = MODAL_WEBSITES.some((website) =>
    currentHostname.includes(website),
  );

  if (modal_elements.length > 0 && isModalWebsite && hide_not_in_viewpoint) {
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

  return {
    dom: elements,
    active_elements: active_elements,
    modal_elements: modal_elements,
    bounding_boxes: boundingBoxes_dict,
    link_dict: link_dict,
  };
}

/**
 * Evaluates and crawls the webpage.
 *
 * @param {Object} params - The parameters object.
 * @param {string} params.url - The URL to crawl.
 * @param {boolean} params.hide_not_in_viewpoint - Whether to hide elements not in the viewport.
 * @param {boolean} params.hide_aria_hidden - Whether to hide elements with aria-hidden attribute.
 * @param {string} params.specific_element_xpath - XPath of a specific element to crawl.
 * @returns {Promise<Object>} The crawl result after post-processing.
 */
async function crawlEvaluate(params, doc = document, win = window) {
  const {
    url,
    hide_not_in_viewpoint,
    hide_aria_hidden,
    specific_element_xpath,
  } = params;
  if (!doc || !doc.body) {
    await new Promise((resolve) => (win.onload = resolve));
  }
  win.innerHeight = 1080;
  win.innerWidth = 1920;

  let specificElementNode = specific_element_xpath
    ? doc.querySelector(`[multion_id='${specific_element_xpath}']`)
    : null;
  if (!(specificElementNode instanceof Node)) {
    specificElementNode = null;
  }

  let isDOMStablized = false;
  let count = 0;
  let maxCount = 5;

  let crawledContent = Crawl(
    doc,
    win,
    specificElementNode,
    hide_not_in_viewpoint,
    null,
    hide_aria_hidden,
  );

  while (count < maxCount && !isDOMStablized) {
    let newContent = Crawl(
      doc,
      win,
      specificElementNode,
      hide_not_in_viewpoint,
      null,
      hide_aria_hidden,
    );

    if (JSON.stringify(crawledContent[0]) === JSON.stringify(newContent[0])) {
      isDOMStablized = true;
    } else {
      crawledContent = newContent;
    }

    count++;
  }

  let [dom, active_elements, modal_elements, node_dict, link_dict] =
    crawledContent;
  let boundingBoxes_dict = {};
  let currentUrl = url || win.location.href;

  for (let [id, node] of Object.entries(node_dict)) {
    boundingBoxes_dict[id] = node.bbox || {};

    let elements = doc.querySelectorAll(`[multion_id='${id}']`);
    elements.forEach((element) => element.removeAttribute("multion_id"));

    if (node.nodeType != 3) {
      node.setAttribute("multion_id", id);
    } else {
      let parentNode = node.parentNode;
      while (parentNode && parentNode.nodeType == 3) {
        parentNode = parentNode.parentNode;
      }
      if (parentNode && !Object.values(node_dict).includes(parentNode)) {
        parentNode.setAttribute("multion_id", id);
      }
    }
  }

  return postProcessCrawlResult({
    dom,
    active_elements,
    modal_elements,
    boundingBoxes_dict,
    currentUrl,
    hide_not_in_viewpoint,
    link_dict,
  });
}

async function crawlIframe(params, doc, win) {
  const {
    url,
    hide_not_in_viewpoint,
    hide_aria_hidden,
    specific_element_xpath,
  } = params;

  if (!doc || !doc.body) {
    await new Promise((resolve) => (win.onload = resolve));
  }
  win.innerHeight = 1080;
  win.innerWidth = 1920;

  let specificElementNode = specific_element_xpath
    ? doc.evaluate(
        specific_element_xpath,
        doc,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null,
      ).singleNodeValue
    : null;

  if (!(specificElementNode instanceof Node)) {
    console.error("The resolved specific element is not a valid DOM Node.");
    specificElementNode = null;
  }

  let crawledContent = Crawl(
    doc,
    win,
    specificElementNode,
    hide_not_in_viewpoint,
    null,
    hide_aria_hidden,
  );

  let [dom, active_elements, modal_elements, node_dict, link_dict] =
    crawledContent;
  let boundingBoxes_dict = {};

  for (let [id, node] of Object.entries(node_dict)) {
    if ("getBoundingClientRect" in node) {
      let boundingBox = node.getBoundingClientRect();
      boundingBoxes_dict[id] = {
        x: boundingBox.x,
        y: boundingBox.y,
        width: boundingBox.width,
        height: boundingBox.height,
      };
    }

    let elements = doc.querySelectorAll(`[multion_id='${id}']`);
    elements.forEach((element) => element.removeAttribute("multion_id"));

    if (node.nodeType != 3) {
      node.setAttribute("multion_id", id);
    } else {
      let parentNode = node.parentNode;
      while (parentNode && parentNode.nodeType == 3) {
        parentNode = parentNode.parentNode;
      }
      if (parentNode && !Object.values(node_dict).includes(parentNode)) {
        parentNode.setAttribute("multion_id", id);
      }
    }
  }

  return {
    dom: dom,
    active_elements: active_elements,
    bounding_boxes: boundingBoxes_dict,
    modal_elements: modal_elements,
    link_dict: link_dict,
  };
}

export {
  Crawl,
  crawlIframe,
  crawlEvaluate,
  checkScrollPosition,
  getElementXPath,
  createNode,
  convert_name,
  domRectToObject,
  getActiveScrollPosition,
  MODAL_WEBSITES,
};

if (typeof window !== "undefined") {
  window.crawlEvaluate = crawlEvaluate;
}
