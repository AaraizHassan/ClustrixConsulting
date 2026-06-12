const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const files = [
  "WEBSITE_EDITING_GUIDE.md",
  "PROJECT_HANDOVER.md"
];

files.forEach(file => {
  const inputPath = path.join(__dirname, file);
  const outputPath = path.join(__dirname, file.replace('.md', '.pdf'));
  
  console.log(`Converting ${file} to PDF...`);
  
  markdownpdf().from(inputPath).to(outputPath, function() {
    console.log(`✅ Created: ${outputPath}`);
  });
});
