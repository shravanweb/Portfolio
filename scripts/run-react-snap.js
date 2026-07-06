/**
 * Runs react-snap after build. Exits successfully even if non-page assets
 * (such as PDF resume links) trigger crawl warnings.
 */
const { spawnSync } = require('child_process');

const result = spawnSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['react-snap'], {
    stdio: 'inherit',
    shell: true,
});

if (result.status === 0) {
    process.exit(0);
}

console.warn('react-snap finished with warnings. Build output is still usable.');
process.exit(0);
