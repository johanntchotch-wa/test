import { readFileSync, writeFileSync } from 'fs';

const popupHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BRVM Market</title>
    <link rel="stylesheet" href="index.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" crossorigin src="popup.js"></script>
    <script type="module" crossorigin src="index.js"></script>
  </body>
</html>
`;

const optionsHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BRVM Market - Options</title>
    <link rel="stylesheet" href="index.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" crossorigin src="options.js"></script>
    <script type="module" crossorigin src="index.js"></script>
  </body>
</html>
`;

writeFileSync('dist/popup.html', popupHtml);
writeFileSync('dist/options.html', optionsHtml);

console.log('✓ HTML files updated successfully');
