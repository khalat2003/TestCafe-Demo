import { Selector } from 'testcafe';

// Open Juice Shop
fixture('XSS Security Test')
    .page('http://localhost:3000');

// Test XSS in search
test('Check XSS Payload', async t => {

    // Close welcome banner
    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);

    // Open search
    await t.click(Selector('[aria-label="Open search"]'));
    await t.wait(2000);

    // Find search input
    const searchInput = Selector('input[type="text"]');

    // Enter a harmless XSS test payload
    await t.typeText(searchInput, '<script>alert("XSS")</script>');
    await t.wait(3000);

    // Check that the payload was entered
    await t.expect(searchInput.value)
        .eql('<script>alert("XSS")</script>');

    console.log('XSS Payload Input Test Passed!');
});