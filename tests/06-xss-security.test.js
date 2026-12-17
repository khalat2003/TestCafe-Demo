
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('XSS Security Test')
    .page('http://localhost:3000');

// Test XSS payload reflection
test('Check XSS Payload Reflection', async t => {

    // Close welcome banner
    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);

    // Open search
    await t.click(Selector('[aria-label="Open search"]'));
    await t.wait(2000);

    // Find search input
    const searchInput = Selector('input[type="text"]');

    // Enter XSS test payload
    const payload = '<script>alert("XSS")</script>';

    await t.typeText(searchInput, payload);
    await t.wait(1000);

    // Submit search
    await t.pressKey('enter');
    await t.wait(3000);

    // Check search result
    await t.expect(Selector('#searchValue').exists).ok();

    // Check payload reflection
    // Check whether the payload exists in HTML
// Check whether the script element exists
    await t.expect(
    Selector('#searchValue').find('script').exists
    ).ok();
    // Check no results message
    await t.expect(Selector('.noResultText').exists).ok();

    console.log('XSS Payload Reflection Test Passed!');
});
