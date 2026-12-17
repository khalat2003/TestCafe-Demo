
import { Selector } from 'testcafe';

// Open the website
fixture('Homepage Test')
    .page('http://localhost:3000');

// Test the homepage
test('Check Homepage', async t => {

    // Check if the website exists
    await t.expect(Selector('app-root').exists).ok();

    console.log('Homepage Test Passed!');
});
