const fs = require("fs");
const { JSDOM } = require("jsdom");

// Get input file path from command-line arguments
const inputFilePath = process.argv[2];
if (!inputFilePath) {
  console.error("Please provide the input file path as a command-line argument.");
  process.exit(1);
}

// Generate output file path
const outputFilePath = inputFilePath.replace(/\.html$/, ".bare-bones.html");

// Load the HTML file
stripHtmlAttributes(inputFilePath, outputFilePath);

function stripHtmlAttributes(inputFilePath, outputFilePath) {
  fs.readFile(inputFilePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading the file:", err);
      return;
    }

    // Parse the HTML
    const dom = new JSDOM(data);
    const document = dom.window.document;

    // Remove all attributes from all elements
    const elements = document.querySelectorAll("*");
    elements.forEach((element) => {
      [...element.attributes].forEach((attr) =>
        element.removeAttribute(attr.name),
      );
    });

    // Remove all <script> tags
    const scriptTags = document.querySelectorAll("script");
    scriptTags.forEach((script) => script.remove());

    // Remove all non-rendering tags
    const nonRenderingTags = document.querySelectorAll("meta, link, source, style, noscript, template, iframe");
    nonRenderingTags.forEach((tag) => tag.remove());

    // Save the modified HTML back to the file
    fs.writeFile(
      outputFilePath,
      document.documentElement.outerHTML,
      "utf8",
      (err) => {
        if (err) {
          console.error("Error writing the file:", err);
        } else {
          console.log("File successfully updated.");
        }
      },
    );
  });
}
