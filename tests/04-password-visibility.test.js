
import { Selector } from 'testcafe';

// Open Juice Shop
fixture('Password Visibility Test')
    .page('http://localhost:3000');

// Test password visibility
test('Check Password Visibility', async t => {

    await t.click(Selector('[aria-label="Close Welcome Banner"]'));
    await t.wait(1000);
    // Open login page
    await t.click(Selector('button[aria-label="Show/hide account menu"]'));
    await t.wait(2000);
    await t.click(Selector('button[aria-label="Go to login page"]'));
    await t.wait(2000);

    // Enter password
    await t.typeText('#password', 'Test12345');

    // Check password is hidden
    await t.expect(Selector('#password').getAttribute('type')).eql('password');

    // Show password
    await t.click(Selector('mat-form-field button'));
    await t.wait(2000);

    // Check password is visible
    await t.expect(Selector('#password').getAttribute('type')).eql('text');

    console.log('Password Visibility Test Passed!');
});
