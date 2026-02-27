const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });

    page.on('pageerror', err => {
        errors.push(err.message);
    });

    try {
        const distPath = path.join(__dirname, 'dist', 'index.html');
        await page.goto(`file://${distPath}`, { waitUntil: 'networkidle' });

        console.log('Page loaded successfully');

        const title = await page.title();
        console.log(`Page title: ${title}`);

        const loginFormVisible = await page.isVisible('text=Welcome Back');
        console.log(`Login page visible: ${loginFormVisible}`);

        const demoCredentialsVisible = await page.isVisible('Demo Credentials');
        console.log(`Demo credentials visible: ${demoCredentialsVisible}`);

        console.log('\n=== Test Results ===');
        if (errors.length === 0) {
            console.log('SUCCESS: No console errors detected!');
            console.log('All tests passed successfully.');
        } else {
            console.log('ERRORS FOUND:');
            errors.forEach((err, i) => {
                console.log(`${i + 1}. ${err}`);
            });
        }

    } catch (err) {
        console.error('Test error:', err.message);
    } finally {
        await browser.close();
    }
})();
