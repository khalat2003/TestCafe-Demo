import { Selector } from 'testcafe';

fixture('OWASP Juice Shop Security Tests')
    .page('http://localhost:3000');

test('Check Juice Shop Homepage', async t => {
    const pageTitle = await Selector('title').innerText;

    console.log('Page Title:', pageTitle);

    await t
        .expect(Selector('app-root').exists).ok()
        .expect(Selector('body').innerText).contains('OWASP Juice Shop');
});