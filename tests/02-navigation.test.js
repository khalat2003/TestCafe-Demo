
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('Navigation Test')
    .page('http://localhost:3000');

// Test login navigation
test('Check Navigation', async t => {

    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);
    // Wait before starting
    await t.wait(2000);

    // Open account menu
    await t.click(Selector('button[aria-label="Show/hide account menu"]'));
    await t.wait(2000);

    // Open login page
    await t.click(Selector('button[aria-label="Go to login page"]'));
    await t.wait(3000);

    // Check email field
    await t.expect(Selector('#email').exists).ok();

    console.log('Navigation Test Passed!');
});
