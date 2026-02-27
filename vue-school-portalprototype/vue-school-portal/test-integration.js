// Integration Test Script
import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Testing frontend deployment...');
    
    // Navigate to the deployed frontend
    await page.goto('https://eyylhhbqsij1.space.minimax.io');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Check if the login page loads
    const title = await page.title();
    console.log('Page title:', title);
    
    // Check for login form
    const loginForm = await page.$('form');
    console.log('Login form found:', !!loginForm);
    
    // Check for email input
    const emailInput = await page.$('input[type="email"]');
    console.log('Email input found:', !!emailInput);
    
    // Check for password input
    const passwordInput = await page.$('input[type="password"]');
    console.log('Password input found:', !!passwordInput);
    
    // Check for demo credentials section
    const demoText = await page.textContent('body');
    console.log('Contains demo credentials:', demoText.includes('Demo Credentials'));
    
    console.log('\n✅ Frontend loaded successfully!');
    console.log('Note: To test full integration, run both frontend and backend locally.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
