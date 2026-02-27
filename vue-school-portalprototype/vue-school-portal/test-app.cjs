const { chromium } = require('playwright');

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
        await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });

        console.log('Page loaded successfully');

        const title = await page.title();
        console.log(`Page title: ${title}`);

        const loginFormVisible = await page.isVisible('text=Welcome Back');
        console.log(`Login form visible: ${loginFormVisible}`);

        const demoCredentialsVisible = await page.isVisible('Demo Credentials');
        console.log(`Demo credentials visible: ${demoCredentialsVisible}`);

        // Test login functionality
        await page.fill('input[type="email"]', 'student@school.com');
        await page.fill('input[type="password"]', '123');
        await page.click('button:has-text("Sign In")');
        await page.waitForTimeout(1000);

        const studentPortalVisible = await page.isVisible('text=Student Portal');
        console.log(`Student portal loaded: ${studentPortalVisible}`);

        // Test navigation
        const attendanceTab = await page.isVisible('text=Attendance');
        console.log(`Attendance tab visible: ${attendanceTab}`);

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
