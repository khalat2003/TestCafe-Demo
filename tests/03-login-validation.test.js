
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('Login Validation Test')
    .page('http://localhost:3000');

// Test empty login
test('Check Empty Login', async t => {

    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);
    // Open account menu
    await t.click(Selector('button[aria-label="Show/hide account menu"]'));
    await t.wait(2000);

    // Open login page
    await t.click(Selector('button[aria-label="Go to login page"]'));
    await t.wait(2000);

    // Check email field
    await t.expect(Selector('#email').exists).ok();

    // Check login button is disabled
    await t.expect(Selector('#loginButton').hasAttribute('disabled')).ok();

    console.log('Login Validation Test Passed!');
});
