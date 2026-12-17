
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('SQL Injection Test')
    .page('http://localhost:3000');

// Test SQL Injection
test('Check SQL Injection', async t => {

    // Close welcome banner
    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);

    // Open account menu
    await t.click(Selector('button[aria-label="Show/hide account menu"]'));
    await t.wait(1000);

    // Open login page
    await t.click(Selector('button[aria-label="Go to login page"]'));
    await t.wait(2000);

    // Enter SQL injection test input
    await t.typeText('#email', "' OR 1=1--");

    // Enter test password
    await t.typeText('#password', 'Test12345');
    await t.wait(1000);

    // Click login
    await t.click('#loginButton');
    await t.wait(3000);

    // Open account menu after login
    await t.click(
        Selector('button[aria-label="Show/hide account menu"]')
    );
    await t.wait(2000);

    // Verify admin login
    await t.expect(
        Selector('button[aria-label="Go to user profile"]')
            .withText('admin@juice-sh.op').exists
    ).ok();

    console.log('SQL Injection Test Passed!');
});
