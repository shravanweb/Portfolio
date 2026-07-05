/**
 * Build-time script to inject AdSense account meta tag into index.html.
 * The AdSense script itself is loaded dynamically only on content-rich pages.
 */
const fs = require('fs');
const path = require('path');

const envFile = path.join(__dirname, '..', '.env');
const htmlFile = path.join(__dirname, '..', 'public', 'index.html');

let clientId = 'ca-pub-6696519751206944';

if (fs.existsSync(envFile)) {
  const envContent = fs.readFileSync(envFile, 'utf8');
  const match = envContent.match(/REACT_APP_ADSENSE_CLIENT_ID=(.+)/);
  if (match && match[1]) {
    clientId = match[1].trim();
  }
} else {
  clientId = process.env.REACT_APP_ADSENSE_CLIENT_ID || clientId;
}

let htmlContent = fs.readFileSync(htmlFile, 'utf8');
const metaTag = `  <meta name="google-adsense-account" content="${clientId}">`;

if (htmlContent.includes('google-adsense-account')) {
  htmlContent = htmlContent.replace(
    /<meta name="google-adsense-account" content="[^"]*">/,
    metaTag.trim()
  );
} else if (htmlContent.includes('<!-- Google AdSense')) {
  htmlContent = htmlContent.replace(
    /<!-- Google AdSense[^>]*-->/,
    `<!-- Google AdSense account verification (script loaded dynamically on content-rich pages only) -->\n${metaTag}`
  );
} else {
  htmlContent = htmlContent.replace(
    '</head>',
    `  <!-- Google AdSense account verification (script loaded dynamically on content-rich pages only) -->\n${metaTag}\n\n</head>`
  );
}

// Remove any global AdSense script to prevent auto ads on low-content routes
htmlContent = htmlContent.replace(
  /\s*<script async src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=[^"]+"\s*crossorigin="anonymous"><\/script>/g,
  ''
);

fs.writeFileSync(htmlFile, htmlContent, 'utf8');
console.log(`✓ AdSense meta tag injected with client ID: ${clientId.substring(0, 20)}...`);
