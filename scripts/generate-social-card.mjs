import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

const logo = await readFile('public/images/inocuar-logo.png');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`
    <!doctype html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <style>
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            width: 1200px;
            height: 630px;
            display: grid;
            place-content: center;
            justify-items: center;
            gap: 30px;
            background: #101613;
            color: #edf2eb;
            font-family: Arial, sans-serif;
          }
          img {
            width: 560px;
            height: 320px;
            object-fit: contain;
          }
          p {
            margin: 0;
            font-size: 30px;
            letter-spacing: 0.2px;
          }
          .accent {
            width: 72px;
            height: 5px;
            border-radius: 5px;
            background: #ff792b;
          }
        </style>
      </head>
      <body>
        <img src="data:image/png;base64,${logo.toString('base64')}" alt="INOCUAR" />
        <p>Limpieza y desinfección especializada</p>
        <div class="accent"></div>
      </body>
    </html>
  `);
  await page.locator('img').evaluate((image) => image.decode());
  await page.screenshot({ path: 'public/images/inocuar-social.jpg', type: 'jpeg', quality: 90 });
} finally {
  await browser.close();
}
