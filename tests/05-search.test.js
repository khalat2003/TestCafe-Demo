
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('Search Test')
    .page('http://localhost:3000/#/');

// Close welcome banner

// Test search function
test('Check Search', async t => {

    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);
    // Open search
    await t.click(Selector('mat-icon').withText('search'));
    await t.wait(2000);

    // Find search field
    const search = Selector('input');

    // Search for apple
    await t.typeText(search, 'apple');
    await t.wait(2000);

    // Check search text
    await t.expect(search.value).eql('apple');

    console.log('Search Test Passed!');
});
