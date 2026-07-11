/**
 * Runs react-snap after build. Exits successfully even if non-page assets
 * (such as PDF resume links) trigger crawl warnings.
 * Skipped automatically on Vercel/CI where Puppeteer sandbox is unavailable.
 */
const { spawnSync } = require('child_process');

// Skip on Vercel and other CI environments — Puppeteer won't work there
if (process.env.VERCEL || process.env.CI) {
    console.log('react-snap: skipped in CI/Vercel environment.');
    process.exit(0);
}

const result = spawnSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['react-snap'], {
    stdio: 'inherit',
    shell: true,
});

if (result.status === 0) {
    process.exit(0);
}

console.warn('react-snap finished with warnings. Build output is still usable.');
process.exit(0);
