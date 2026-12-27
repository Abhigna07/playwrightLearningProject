import {chromium, expect, test} from '@playwright/test';
import { broadcastProtocol } from 'node:stream/iter';
import path from 'node:path';


test('locator example all', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const linksOnPage = await page.getByRole('link');
        expect(await linksOnPage.count()).toBeGreaterThan(0);

    } finally{
        browser.close();
    }

});

test('locator example allInnerTexts', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const innerTexts = await page.getByRole('link').allInnerTexts();
        innerTexts.forEach((text) => console.log(text));

    } finally
    {
        await browser.close();
    }
});

test('locator example allTextContents', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const innerTexts = await page.getByRole('link').allTextContents();
        innerTexts.forEach((text) => console.log(text));

    } finally
    {
        await browser.close();
    }
});

test('locator example and', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        await page.getByRole('link').and(page.getByText('Dropdown',{exact:true})).click();
        await page.waitForURL('https://the-internet.herokuapp.com/dropdown', {waitUntil:'domcontentloaded'});
    }finally{
        browser.close();
    }

});

test('locator example ariaSnapshot', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const ariaSnapshot = await page.getByRole('link').and(page.getByText('Dropdown', { exact: true })).ariaSnapshot();
        expect(ariaSnapshot).toContain('link "Dropdown"');
        console.log(ariaSnapshot);
    } finally
    {
        await browser.close();
    }
});

test('locator example ariaSnapshotJSON', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const ariaSnapshotJSON = await page.getByRole('link')
            .and(page.getByText('Dropdown', { exact: true }))
            .ariaSnapshotJSON();
        const ariaSnapshotString = JSON.stringify(ariaSnapshotJSON);
        expect(ariaSnapshotString).toContain('"role":"link"');
        expect(ariaSnapshotString).toContain('"name":"Dropdown"');
        console.log(ariaSnapshotString);
    } finally
    {
        await browser.close();
    }
});

test('locator example blur and focus', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const link = await page.getByRole('link')
            .and(page.getByText('Dropdown', { exact: true }));
        await link.focus();
        await expect(link).toBeFocused();
        await link.blur();
        await expect(link).not.toBeFocused();

    } finally {
        await browser.close();
    }
});

test('locator example boundingBox', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/', { waitUntil: 'domcontentloaded' });
        const coords = await page.getByRole('link')
            .and(page.getByText('Dropdown', { exact: true }))
            .boundingBox();
        if (!coords) {
            throw new Error('Dropdown link is not visible');
        }
        await page.mouse.click(
            coords.x + coords.width / 2,
            coords.y + coords.height / 2,
        );

    } finally {
        await browser.close();
    }
});

test('locator example check, nth', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'commit' });
        const checkboxes = page.getByRole('checkbox');
        await expect(checkboxes).toHaveCount(2);

        const firstCheckbox = checkboxes.nth(0);
        const secondCheckbox = checkboxes.nth(1);
        await firstCheckbox.check();
        await secondCheckbox.check();

        await expect(firstCheckbox).toBeChecked();
        await expect(secondCheckbox).toBeChecked();
    } finally {
        await browser.close();
    }
});

test('locator example clear,fill,first, inputValue', async () => {
 const browser = await chromium.launch();
 const nameValue = 'abhigna';

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.fill(nameValue);
        expect(await textBoxField.inputValue()).toBe(nameValue)
        await textBoxField.clear();
        expect(await textBoxField.inputValue()).toBeNull;

    } finally{
        browser.close();
    }
        
});

test('locator example RightclickWithShift', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.click({
            button: 'right',
            modifiers: ['Shift'],
        });

    } finally {
        await browser.close();
    }
});

test('locator example contentFrame', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/frames', { waitUntil: 'commit' });
        await page.getByText('iFrame').click();
        const frame1 = await page.locator('[title="Rich Text Area"]');
        const frameBody = await frame1.contentFrame();
        await frameBody.locator('#tinymce').fill('abhigna');
    }finally{
        browser.close();
    }
});

test('locator example count', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'commit' });
        const checkboxes = await page.getByRole('checkbox');
        await expect(checkboxes).toHaveCount(2);

    } finally {
        await browser.close();
    }
});

test('locator example dblclick', async () => {
const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.dblclick({
            button: 'right',
            modifiers: ['Shift'],
        });

    } finally {
        await browser.close();
    }

});

test('locator example describe and description', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const dropDownLink = await page.getByRole('link').and(page.getByText('Dropdown',{exact:true})).describe('dropDownLink');
        console.log(dropDownLink.description());
        const autocompleteLink = await page.getByRole('link').and(page.getByText('Autocomplete',{exact:true}));
        console.log(autocompleteLink.description());
    }finally{
        browser.close();
    }
});

test('locator example dispatchEvent', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        await page.getByRole('link').and(page.getByText('Dropdown',{exact:true})).dispatchEvent('click');
        await page.waitForURL('https://the-internet.herokuapp.com/dropdown');
    }finally{
        browser.close();
    }
});

test('locator example dragTo', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/drag_and_drop',{waitUntil:'domcontentloaded'});
        const source = await page.locator('#column-a');
        const target = await page.locator('#column-b')
        await source.dragTo(target);
    }finally{browser.close();}
});

test('locator example drop', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/upload', { waitUntil: 'domcontentloaded' });
        const fileInput = page.locator('#drag-drop-upload');
        // Alternative: provide the file contents directly instead of using text.txt.
        // await fileInput.drop({
        //     files: {
        //         name: 'note.txt',
        //         mimeType: 'text/plain',
        //         buffer: Buffer.from('hello'),
        //     },
        // });
        await fileInput.drop({
            files: path.resolve(__dirname, '..', 'text.txt'),
        });
          } finally {
        await browser.close();
    }
});

test('locator example evaluate', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', {
            waitUntil: 'domcontentloaded',
        });

        const headingColor = await page.locator('h1').evaluate(
            element => getComputedStyle(element).color,
        );

        console.log('Heading color:', headingColor);
        expect(headingColor).toBeTruthy();
    } finally {
        await browser.close();
    }
});

test('locator example evaluateAll', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.goto('https://the-internet.herokuapp.com/', {
            waitUntil: 'domcontentloaded',
        });

        const linkColors = await page.locator('a').evaluateAll(
            links => links.map(link => getComputedStyle(link).color),
        );

        console.log('Link colors:', linkColors);
        expect(linkColors.length).toBeGreaterThan(0);
        expect(linkColors.every(Boolean)).toBe(true);
    } finally {
        await browser.close();
    }
});

test('locator example evaluateHandle', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.setContent('<h1 style="color: rgb(255, 0, 0)">Hello</h1>');

        const headingHandle = await page.locator('h1').evaluateHandle(element => element);
        const headingColor = await headingHandle.evaluate(
            element => getComputedStyle(element).color,
        );

        console.log('Heading color:', headingColor);
        expect(headingColor).toBe('rgb(255, 0, 0)');
    } finally {
        await browser.close();
    }
});

test('locator example filter', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <ul>
                <li><span>Visible item</span></li>
                <li style="display: none"><span>Hidden item</span></li>
            </ul>
        `);

        const visibleItems = page.locator('li').filter({
            hasText: 'Visible',
            visible: true,
        });
        const hiddenItems = page.locator('li').filter({
            has: page.locator('span'),
            hasText: 'Hidden',
            visible: false,
        });

        await expect(visibleItems).toHaveCount(1);
        await expect(visibleItems).toHaveText('Visible item');
        await expect(hiddenItems).toHaveCount(1);
        await expect(hiddenItems).toHaveText('Hidden item');
    } finally {
        await browser.close();
    }
});

test('locator example frameLocator', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/frames', { waitUntil: 'commit' });
        await page.getByText('iFrame').click();
        const frame1 = await page.frameLocator('[title="Rich Text Area"]');
        await frame1.locator('#tinymce').fill('abhigna');
    }finally{
        browser.close();
    }
});

test('locator example getAttribute', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        const linkurl = await page.getByRole('link').and(page.getByText('Dropdown',{exact:true}));
        await expect(linkurl).toHaveAttribute('href');
        expect(await linkurl.getAttribute('href')).toBe('/dropdown')

    }finally{
        browser.close();
    }
});

test('locator example highlight,hideHighlight and isVisible', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<button id="submit">Submit</button>');
        const submitButton = page.locator('#submit');

        await expect(submitButton).toBeVisible();
        await submitButton.highlight({
            style: {
                color: 'red',
                outline: '2px solid red',
            },
        });
        await page.hideHighlight();

    } finally {
        await browser.close();
    }
});

test('locator example hover, visible', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/hovers',{waitUntil:'domcontentloaded'});
        await page.locator('[alt="User Avatar"]').first().hover();
        expect(await page.getByText('View profile').visible().isVisible()).toBe(true);

    }finally{
        browser.close();
    }
});

test('locator example innerHTML', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/hovers',{waitUntil:'domcontentloaded'});
       console.log(await page.locator('div.example').innerHTML());


    }finally{
        browser.close();
    }
});

test('locator example innerText', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <h1>
                Welcome <span>to Playwright</span>
                <span style="display: none">Hidden text</span>
            </h1>
        `);

        const innerTextValue = await page.locator('h1').innerText();

        console.log(innerTextValue);
        expect(innerTextValue).toBe('Welcome to Playwright');
        expect(innerTextValue).not.toContain('Hidden text');
    } finally {
        await browser.close();
    }
});

test('locator example isChecked', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'domcontentloaded' });
        const checkboxes = page.getByRole('checkbox');
        const secondCheckbox = checkboxes.nth(1);
        expect(await secondCheckbox.isChecked()).toBe(true);

    } finally {
        await browser.close();
    }
});

test('locator example isDisabled', async () => {
 const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const sendButton = await page.locator('#send').isDisabled();
        expect(await sendButton).toBe(true);
    } finally{
        browser.close();
    }
        
});

test('locator example isEditable', async () => {
 const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.locator('input#name').isEditable();
        expect(await textBoxField).toBe(true);
    } finally{
        browser.close();
    }

        
});

test('locator example isEnabled', async () => {
 const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const joinButton = await page.locator('#join').isDisabled();
        expect(await joinButton).toBe(true);
    } finally{
        browser.close();
    }
        
});

test('locator example isHidden', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <button id="visible-button">Visible</button>
            <button id="hidden-button" hidden>Hidden</button>
        `);

        const visibleButton = page.locator('#visible-button');
        const hiddenButton = page.locator('#hidden-button');

        expect(await visibleButton.isHidden()).toBe(false);
        expect(await hiddenButton.isHidden()).toBe(true);

        await expect(visibleButton).toBeVisible();
        await expect(hiddenButton).toBeHidden();
    } finally {
        await browser.close();
    }
});

test('locator example last', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <input type="radio" name="size" value="small">
            <input type="radio" name="size" value="medium">
            <input type="radio" name="size" value="large">
        `);

        const lastRadioButton = page.locator('input[type="radio"]').last();
        await lastRadioButton.check();

        await expect(lastRadioButton).toBeChecked();
        await expect(page.locator('input[value="small"]')).not.toBeChecked();
        await expect(page.locator('input[value="medium"]')).not.toBeChecked();

    } finally {
        await browser.close();
    }
});

test('locator example locator', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <article>
                <div>Playwright</div>
                <button>Submit</button>
            </article>
            <article>
                <div>Cypress</div>
                <button>Submit</button>
            </article>
        `);

        const nestedButton = page.locator('article').locator('button');
        await expect(nestedButton).toHaveCount(2);

        const playwrightDiv = page.locator('article').locator('div', {
            hasText: 'Playwright',
        });
        await expect(playwrightDiv).toHaveCount(1);
        await expect(playwrightDiv).toHaveText('Playwright');

        const playwrightArticle = page.locator('article').filter({
            hasText: 'Playwright',
        });
        await expect(playwrightArticle).toHaveCount(1);
        await expect(playwrightArticle.locator('button')).toHaveText('Submit');
    } finally {
        await browser.close();
    }
});

test('locator example normalize', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <button type="button">Submit</button>
        `);

        // 1. Take an AI aria snapshot.
        const snapshot = await page.ariaSnapshot({ mode: 'ai' });
        console.log(snapshot);

        // 2. Get the ref shown for the Submit button in the snapshot.
        // Example snapshot line: button "Submit" [ref=e2]
        const ref = snapshot.includes('[ref=')
            ? snapshot.substring(
                snapshot.indexOf('[ref=') + '[ref='.length,
                snapshot.indexOf(']', snapshot.indexOf('[ref=')),
            )
            : '';
        expect(ref).not.toBe('');

        // 3. Normalize the ref into a resilient Playwright locator.
        const normalized = await page.getByRef(ref).normalize();

        console.log(normalized.toString());
        // getByRole('button', { name: 'Submit' })
        await expect(normalized).toHaveText('Submit');
    } finally {
        await browser.close();
    }
});

test('locator example or', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <button type="button">Save</button>
            <div role="dialog">Confirm security settings</div>
        `);

        const saveButton = page.getByRole('button', { name: 'Save' });
        const securityDialog = page.getByText('Confirm security settings');
        const saveOrDialog = saveButton.or(securityDialog);

        await expect(saveOrDialog.first()).toBeVisible();
        await expect(saveButton).toBeVisible();
        await expect(securityDialog).toBeVisible();
    } finally {
        await browser.close();
    }
});

test('locator example page', async () => {
 const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const joinButton = await page.locator('#join');
        const locatorPage = await joinButton.page();
        expect(locatorPage).toBe(page);

       
    } finally{
        browser.close();
    }
        
});

test('locator example press', async () => {
    const browser = await chromium.launch();
    const nameValue = 'Abhigna';
    const messageValue = 'Hello from Playwright';
    const roomName = `locator-press-${Date.now()}`;

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto(`https://the-internet.herokuapp.com/chat?room=${roomName}`);
        await expect(page.getByRole('status')).toHaveText('Connected');

        const nameField = page.getByRole('textbox', { name: 'Name' });
        await nameField.fill(nameValue);
        await nameField.press('Enter');

        const messageField = page.getByRole('textbox', { name: 'Message' });
        await expect(messageField).toBeEnabled();
        await messageField.fill(messageValue);
        await messageField.press('Enter');

        await expect(page.getByRole('log')).toContainText(`${nameValue}: ${messageValue}`);

    } finally {
        await browser.close();
    }
});

test('locator example pressSequentially', async () => {
 const browser = await chromium.launch();
 const nameValue = 'abhigna';

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.pressSequentially(nameValue,{delay:100})
        expect(await textBoxField.inputValue()).toBe(nameValue)

    } finally{
        browser.close();
    }
        
});

test('locator example screenshot', async ({},testInfo) => {
 const screenshotPath = testInfo.outputPath('chatField.jpeg');
 const browser = await chromium.launch();
 const nameValue = 'abhigna';

    try {
        const context = await browser.newContext()
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.pressSequentially(nameValue,{delay:100})
        expect(await textBoxField.inputValue()).toBe(nameValue)
        await page.screenshot({path:screenshotPath,type:'jpeg'})

    } finally{
        browser.close();
    }
        
});

test('locator example scrollIntoViewIfNeeded', async () => {
 const browser = await chromium.launch();
    try {
        const context = await browser.newContext()
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/', { waitUntil: 'domcontentloaded' });
        const webSocketLink = await page.getByText('WebSocket');
        await webSocketLink.scrollIntoViewIfNeeded();

    } finally{
        browser.close();
    }
        
});

test('locator example selectOption', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <select id="multiple-dropdown" multiple>
                <option value="1">Option 1</option>
                <option value="2">Option 2</option>
                <option value="3">Option 3</option>
                <option value="4">Option 4</option>
            </select>
        `);
        const selectBox = page.locator('#multiple-dropdown');

        await selectBox.selectOption('1');
        await selectBox.selectOption({ label: 'Option 3' });
        const selectedValues = await selectBox.selectOption({ index: 2 });
        expect(selectedValues).toEqual(['3']);
    } finally {
        await browser.close();
    }
});

test('locator example selectText', async () => {
 const browser = await chromium.launch();
 const nameValue = 'abhigna';

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/chat', { waitUntil: 'commit' });
        const textBoxField = await page.getByRole('textbox').first();
        await textBoxField.fill(nameValue);
        await textBoxField.selectText();
        await textBoxField.press('Backspace');
        expect(await textBoxField.inputValue()).toBe("");

    } finally{
        browser.close();
    }
        
});

test('locator example setChecked', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'domcontentloaded' });
        const checkboxes = page.getByRole('checkbox');
        await expect(checkboxes).toHaveCount(2);

        const firstCheckbox = checkboxes.nth(0);
        const secondCheckbox = checkboxes.nth(1);
        await firstCheckbox.setChecked(true);
        await secondCheckbox.setChecked(true);

        await expect(firstCheckbox).toBeChecked();
        await expect(secondCheckbox).toBeChecked();
    } finally {
        await browser.close();
    }
});

test('locator example setInputFiles', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/upload', { waitUntil: 'domcontentloaded' });
        const fileUpload = await page.locator('#file-upload');
        await fileUpload.setInputFiles(path.join(__dirname, '..', 'text.txt'));
        //await fileUpload.setInputFiles([path.join(__dirname, '..', 'text.txt'),path.join(__dirname, '..', 'tsconfig.json')]);
    } finally {
        await browser.close();
    }
});

test('locator example tap', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext({
            hasTouch: true,
        });
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', {
            waitUntil: 'domcontentloaded',
        });

        const firstCheckbox = page.locator('input[type="checkbox"]').first();
        await firstCheckbox.tap();

        await expect(firstCheckbox).toBeChecked();
    } finally {
        await browser.close();
    }
});

test('locator example textContent', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <h1>
                Welcome <span>to Playwright</span>
                <span style="display: none">Hidden text</span>
            </h1>
        `);

        const textContentValue = await page.locator('h1').textContent();

        console.log(textContentValue);
        expect(textContentValue?.replace(/\s+/g, ' ').trim()).toBe(
            'Welcome to Playwright Hidden text',
        );
        expect(textContentValue).toContain('Hidden text');
    } finally {
        await browser.close();
    }
});

test('locator example toString', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/', {
            waitUntil: 'domcontentloaded',
        });

        const firstCheckbox = page
            .locator('input[type="checkbox"]')
            .first()
            .describe('First checkbox');

        const description = firstCheckbox.toString();

        console.log(description);
        expect(description).toContain('First checkbox');
    } finally {
        await browser.close();
    }
});

test('locator example uncheck', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'domcontentloaded' });
        const checkboxes = page.getByRole('checkbox');
        await expect(checkboxes).toHaveCount(2);

        const firstCheckbox = checkboxes.nth(0);
        const secondCheckbox = checkboxes.nth(1);
        await firstCheckbox.uncheck();
        await secondCheckbox.check();

        await expect(firstCheckbox).not.toBeChecked();
        await expect(secondCheckbox).toBeChecked();
    } finally {
        await browser.close();
    }
});

test('locator example waitFor', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'domcontentloaded' });

        const firstCheckbox = page.locator('input[type="checkbox"]').first();

        await firstCheckbox.waitFor({
            state: 'visible',
            timeout: 5000,
        });

        await expect(firstCheckbox).toBeVisible();
        await firstCheckbox.check();
        await expect(firstCheckbox).toBeChecked();
    } finally {
        await browser.close();
    }
});

test('locator example waitForFunction', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <button id="start">Start</button>
            <div id="status" data-testid="status">Waiting</div>
            <script>
                document.querySelector('#start').addEventListener('click', () => {
                    setTimeout(() => {
                        document.querySelector('#status').textContent = 'Ready';
                    }, 500);
                });
            </script>
        `);

        await page.getByRole('button', { name: 'Start' }).click();

        await page.getByTestId('status').waitForFunction(
            (element: HTMLElement, value: string) => element.textContent === value,
            'Ready',
        );

        await expect(page.locator('#status')).toHaveText('Ready');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates using within() to select the second cell independently in each table row.
 */
test('locator example within', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <table>
                <tr><td>Apple</td><td>$1</td></tr>
                <tr><td>Banana</td><td>$2</td></tr>
                <tr><td>Cherry</td><td>$3</td></tr>
            </table>
        `);

        const prices = page.getByRole('cell').nth(1).within(page.getByRole('row'));
        await expect(prices).toHaveText(['$1', '$2', '$3']);
    } finally {
        await browser.close();
    }
});
