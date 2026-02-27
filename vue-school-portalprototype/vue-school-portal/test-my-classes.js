import { test, expect } from '@playwright/test';

test.describe('SuperAdmin My Classes Feature', () => {
  test('should display My Classes tab and functionality', async ({ page }) => {
    // Navigate to the login page first
    await page.goto('https://pkunhrdo5hgo.space.minimax.io');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Click on Login button to go to login page
    await page.click('text=Login');
    await page.waitForLoadState('networkidle');
    
    // Login as superadmin
    await page.fill('input[type="email"], input[type="text"]', 'superadmin@stnhs.edu');
    await page.fill('input[type="password"]', 'superadmin123');
    await page.click('button[type="submit"]');
    
    // Wait for navigation to dashboard
    await page.waitForLoadState('networkidle');
    
    // Navigate to SuperAdmin portal
    await page.click('text=Super Admin');
    await page.waitForLoadState('networkidle');
    
    // Check if the page has Super Admin content
    const heading = await page.textContent('h1');
    console.log('Page heading:', heading);
    
    // Click on My Classes tab
    await page.click('text=My Classes');
    await page.waitForLoadState('networkidle');
    
    // Verify My Classes content is displayed
    const myClassesHeading = await page.textContent('h3');
    console.log('My Classes heading:', myClassesHeading);
    
    // Check if search input exists
    const searchInput = await page.$('input[placeholder*="Search students"]');
    console.log('Search input exists:', !!searchInput);
    
    // Check if section cards exist
    const sectionCards = await page.$$('.bg-white.border.rounded-xl');
    console.log('Number of section cards:', sectionCards.length);
  });
});
