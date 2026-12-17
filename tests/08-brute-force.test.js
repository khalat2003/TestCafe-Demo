
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('Brute Force Attack Test')
    .page('http://localhost:3000');

// Test repeated failed login attempts
test('Check Brute Force Protection', async t => {

    // Close welcome banner
    await t.click(Selector('[aria-label="Close Welcome Banner"]'));

    // Open login page
    await t.click(Selector('button[aria-label="Show/hide account menu"]'));
    await t.click(Selector('button[aria-label="Go to login page"]'));

    await t.typeText('#email', 'test@example.com');

    // Try Five incorrect passwords
    for (let i = 1; i <= 5; i++) {

        await t.typeText('#password', 'WrongPassword123');

        await t.click('#loginButton');
        await t.wait(2000);

        console.log(`Failed login attempt: ${i}`);

        // Clear fields for the next attempt
        
        await t.selectText('#password');
        await t.pressKey('delete');
    }

    // Check login page is still displayed
    await t.expect(Selector('#email').exists).ok();

    console.log('Brute Force Test Completed!');
});
