import {chromium,test,expect} from '@playwright/test'
import { broadcast } from 'node:stream/iter';

/**
 * Verifies that an init script changes the page title after the document loads.
 */
test('Page example addinitscript', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.addInitScript(() => {
            document.addEventListener('DOMContentLoaded', () => {
                document.title = 'added initial script';
            });
        });

        await page.goto('https://example.com');
        await expect(page).toHaveTitle('added initial script');
    } finally {
        await browser.close();
    }


});

/**
 * Demonstrates dismissing a blocking notice with addLocatorHandler before
 * continuing with the intended page action.
 * noWaitAfter boolean (optional) Added in: v1.44#

By default, after calling the handler Playwright will wait until the overlay becomes hidden, and only then Playwright will continue with the action/assertion that triggered the handler. This option allows to opt-out of this behavior, so that overlay can stay visible after the handler has run.

times number (optional) Added in: v1.44#

Specifies the maximum number of times this handler should be called. Unlimited by default.
 */
test('page example addLocatorHandler', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent(`
            <button id="show-notice">Show notice</button>
            <button id="continue">Continue</button>
            <p id="result">Waiting</p>
            <div id="notice" role="dialog" aria-label="Timed notice" style="
                display: none;
                position: fixed;
                inset: 0;
                z-index: 1;
                background: white;
            ">
                <p>A notice appeared while the page was open.</p>
                <button id="dismiss">Dismiss</button>
            </div>
            <script>
                document.querySelector('#show-notice').addEventListener('click', () => {
                    document.querySelector('#notice').style.display = 'block';
                });
                document.querySelector('#dismiss').addEventListener('click', () => {
                    document.querySelector('#notice').style.display = 'none';
                });
                document.querySelector('#continue').addEventListener('click', () => {
                    document.querySelector('#result').textContent = 'Continued';
                });
            </script>
        `);

        const notice = page.getByRole('dialog', { name: 'Timed notice' });
        await page.addLocatorHandler(notice, async () => {
            await page.getByRole('button', { name: 'Dismiss' }).click();
        });

        await page.getByRole('button', { name: 'Show notice' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.locator('#result')).toHaveText('Continued');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates injecting JavaScript with page.addScriptTag().
 *
 * Supply one script source option: `content` for inline source, `path` for a
 * local file, or `url` for a remote script. The optional `type` sets the
 * script type, such as `module`. This example uses `content`.
 */
test('page example addScriptTag', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent('<p id="status">Waiting</p>');
        await page.addScriptTag({
            content: "document.querySelector('#status').textContent = 'Script loaded';",
        });

        await expect(page.locator('#status')).toHaveText('Script loaded');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates adding a stylesheet with page.addStyleTag().
 *
 * Use `content` for inline CSS, `path` for a local stylesheet, or `url` for a
 * remote stylesheet. This example uses `content` to change the paragraph color.
 */
test('page example addStyleTag', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent('<p id="message">Styled by Playwright</p>');
        await page.addStyleTag({
            content: '#message { color: rgb(0, 128, 0); }',
        });

        await expect(page.locator('#message')).toHaveCSS('color', 'rgb(0, 128, 0)');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates capturing the page-wide accessibility tree with page.ariaSnapshot().
 *
 * Options include `boxes` to include element bounds, `depth` to limit nesting,
 * `mode` to choose the default or AI-optimized snapshot, `signal` to cancel the
 * operation, and `timeout` to set its maximum duration. This example uses defaults.
 */
test('page example ariaSnapshot', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent(`
            <main>
                <h1>ARIA snapshot example</h1>
                <button>Save changes</button>
            </main>
        `);

        const snapshot = await page.ariaSnapshot();
        expect(snapshot).toContain('heading "ARIA snapshot example"');
        expect(snapshot).toContain('button "Save changes"');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates capturing the page accessibility tree as a JSON value.
 *
 * Like page.ariaSnapshot(), options include `boxes`, `depth`, `mode`, `signal`,
 * and `timeout`. This example stringifies the default JSON snapshot to verify
 * its accessible names without depending on the full tree shape.
 */
test('page example ariaSnapshotJSON', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent(`
            <main>
                <h1>ARIA snapshot JSON example</h1>
                <button>Save changes</button>
            </main>
        `);

        const snapshot = await page.ariaSnapshotJSON();
        const snapshotJson = JSON.stringify(snapshot);
        expect(snapshotJson).toContain('ARIA snapshot JSON example');
        expect(snapshotJson).toContain('Save changes');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates bringing a page in the browser context to the foreground.
 */
test('page example bringToFront', async () => {
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const page1 = await context.newPage();
        await page.goto('https://example.com')
        await page1.goto('https://google.com')
        await page.bringToFront();
    }
    finally {
        browser.close();
    }

});

/**
 * Demonstrates cancelling an active locator-picking session.
 */
test('page example cancelPickLocator', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent('<button>Pick this button</button>');

        const picking = page.pickLocator();
        const pickingCancelled = expect(picking).rejects.toThrow('Locator picking was cancelled');
        await page.cancelPickLocator();
        await pickingCancelled;
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates clearing the page's stored console messages.
 * After clearing, page.consoleMessages() only returns newer messages.
 */
test('page example clearConsoleMessages', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.evaluate(() => console.log('before clear'));
        const messagesBeforeClear = await page.consoleMessages();
        expect(messagesBeforeClear.map((message) => message.text())).toContain('before clear');

        await page.clearConsoleMessages();
        expect(await page.consoleMessages()).toHaveLength(0);

        await page.evaluate(() => console.log('after clear'));
        const messagesAfterClear = await page.consoleMessages();
        expect(messagesAfterClear.map((message) => message.text())).toEqual(['after clear']);
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates clearing errors recorded from uncaught page exceptions.
 * After clearing, page.pageErrors() only returns errors thrown afterward.
 */
test('page example clearPageErrors', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        const beforeClearError = page.waitForEvent('pageerror');
        await page.evaluate(() => {
            setTimeout(() => {
                throw new Error('before clear');
            }, 0);
        });
        await beforeClearError;

        const errorsBeforeClear = await page.pageErrors();
        expect(errorsBeforeClear.map((error) => error.message)).toContain('before clear');

        await page.clearPageErrors();
        expect(await page.pageErrors()).toHaveLength(0);

        const afterClearError = page.waitForEvent('pageerror');
        await page.evaluate(() => {
            setTimeout(() => {
                throw new Error('after clear');
            }, 0);
        });
        await afterClearError;

        const errorsAfterClear = await page.pageErrors();
        expect(errorsAfterClear.map((error) => error.message)).toEqual(['after clear']);
    } finally {
        await browser.close();
    }
});

test('page example close',async () =>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();  
    await page.goto('https://google.com');
    await page.close();
    console.log('Is page closed :' , await page.isClosed());
    await context.close();
    await browser.close();
});

test('page example consoleMessages',async () =>{
 const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.evaluate(()=>console.log('Console Messages'));
        const consoleMessages = await page.consoleMessages();
        expect(consoleMessages.map((message)=> message.text())).toContain('Console Messages');
    }
    finally
    {
        browser.close();

    }
});

/**
 * Demonstrates retrieving the page's full HTML with page.content().
 *
 * The `includeShadow` option includes open shadow roots as declarative shadow
 * DOM when true. It defaults to false; closed shadow roots are never included.
 */
test('page example content', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://example.com');
        const content = await page.content({ includeShadow: true });
        console.log(content);
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that page.context() returns the BrowserContext that created the page.
 */
test('page example context', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        expect(page.context()).toBe(context);
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates dragging an element to a drop target on a live test page.
 *
 * Options include `force` to bypass actionability checks, `scroll` to control
 * scrolling, `sourcePosition` and `targetPosition` to choose drag coordinates,
 * `steps` to control intermediate mouse moves, `strict` to require unique
 * selectors, `timeout` to set a limit, `trial` to check readiness without
 * dragging, and `signal` to cancel. `noWaitAfter` is deprecated and has no effect.
 */
test('page example dragAndDrop', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://testpages.eviltester.com/pages/interaction/drag-drop/');
        await page.dragAndDrop('#draggable1', '#droppable1', {force:true});

        await expect(page.locator('#droppable1')).toContainText('Dropped!');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates emulating print media and user preferences with page.emulateMedia().
 *
 * Options include `media` (`screen` or `print`), `colorScheme` (`light` or
 * `dark`), `contrast` (`no-preference` or `more`), `forcedColors` (`active` or
 * `none`), and `reducedMotion` (`reduce` or `no-preference`). Passing `null`
 * disables emulation for the corresponding option.
 */
test('page example emulateMedia', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.setContent('<p>Media emulation example</p>');
        await page.emulateMedia({
            media: 'print',
            colorScheme: 'dark',
            reducedMotion: 'reduce',
        });

        expect(await page.evaluate(() => window.matchMedia('print').matches)).toBe(true);
        expect(await page.evaluate(() =>
            window.matchMedia('(prefers-color-scheme: dark)').matches
        )).toBe(true);
        expect(await page.evaluate(() =>
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Reads page state with a function executed in the browser.
 * An optional `arg` passes data into the function; `exposeFunctions` allows
 * functions in that argument to call back into the test.
 */
test('page example evaluate', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<title>Evaluate example</title>');

        const title = await page.evaluate(() => document.title);

        expect(title).toBe('Evaluate example');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates getting a JSHandle for a page value and reading its JSON value.
 * The optional `arg` and `exposeFunctions` options work like page.evaluate().
 */
test('page example evaluateHandle', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<title>EvaluateHandle example</title>');

        const titleHandle = await page.evaluateHandle(() => document.title);
        try {
            expect(await titleHandle.jsonValue()).toBe('EvaluateHandle example');
        } finally {
            await titleHandle.dispose();
        }
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates using exposeBinding() to read details about the page and frame
 * that called the binding, then return those details to page JavaScript.
 */
test('page example exposeBinding', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<title>Binding page details</title>');

        await page.exposeBinding('getPageDetails', async ({ page, frame }) => ({
            url: page.url(),
            title: await page.title(),
            isMainFrame: frame === page.mainFrame(),
        }));

        const pageDetails = await page.evaluate('window.getPageDetails()');
        expect(pageDetails).toEqual({
            url: 'about:blank',
            title: 'Binding page details',
            isMainFrame: true,
        });
    } finally {
        await browser.close();
    }
});

/**
 * Exposes a test-side function on the page's window object.
 * The method takes a name and callback; it has no options object.
 */
test('page example exposeFunction', async () => {
    
    const browser = await chromium.launch();


    const context = await browser.newContext();
    const page = await context.newPage();
    await page.exposeFunction('double', (value: number) => value * 2);

    const result = await page.evaluate('window.double(5)');
    expect(result).toBe(10);
});

/**
 * Demonstrates finding and reading an iframe on a live page with page.frame().
 *
 * Pass a frame name string, or an options object with `name` or `url`.
 * The URL option accepts a string/glob, RegExp, URLPattern, or predicate.
 * The method returns null when no frame matches.
 */
test('page example frame', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://the-internet.herokuapp.com/iframe');
        const editorFrame = page.frame({ url: 'about:srcdoc' });
        if (!editorFrame) {
            throw new Error('The editor iframe was not found');
        }

        await expect(editorFrame.locator('body')).toHaveAttribute(
            'aria-label',
            'Rich Text Area. Press ALT-0 for help.',
        );
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates locating an iframe by its CSS selector and checking content inside it.
 */
test('page example frameLocator', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://the-internet.herokuapp.com/iframe');
        const editorBody = page.frameLocator('#mce_0_ifr').locator('body');

        await expect(editorBody).toHaveAttribute(
            'aria-label',
            'Rich Text Area. Press ALT-0 for help.',
        );
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates that page.frames() returns the main frame and attached iframes.
 */
test('page example frames', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://the-internet.herokuapp.com/iframe');
        await page.locator('#mce_0_ifr').waitFor();

        const frameUrls = page.frames().map((frame) => frame.url());
        expect(frameUrls).toContain(page.url());
        expect(frameUrls).toContain('about:srcdoc');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates goto, history navigation, reload, and navigation waiters.
 *
 * Navigation options include `waitUntil`, `timeout`, and `signal`; `goto` also
 * accepts `referer`. `waitForURL` accepts a URL or matching pattern.
 * `waitUntil` supports `load` (default), `domcontentloaded`, `commit` (response
 * received and document loading begins), or `networkidle` (discouraged for tests).
 * `waitForNavigation` is deprecated and racy; prefer `waitForURL`.
 */
test('page example navigation commands', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const firstUrl = 'https://example.com/';
        const secondUrl = 'https://example.org/';

        const firstNavigation = page.waitForURL(firstUrl, {
            waitUntil: 'domcontentloaded',
        });
        await page.goto(firstUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 15000,
        });
        await firstNavigation;
        await page.waitForLoadState('load');

        await page.goto(secondUrl, { waitUntil: 'domcontentloaded' });
        await page.goBack({ waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(firstUrl);

        await page.goForward({ waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(secondUrl);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle('Example Domain');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates clearing a red debug highlight created by locator.highlight().
 * page.hideHighlight() takes no options and hides all locator highlights on the page.
 */
test('page example hideHighlight', async () => {
    const browser = await chromium.launch();

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.setContent('<h1>Highlight this heading</h1>');

    const heading = page.getByRole('heading', { name: 'Highlight this heading' });
    const highlight = await heading.highlight({
        style: {
            outline: '3px solid red',
            backgroundColor: 'rgba(255, 0, 0, 0.2)',
        },
    });
    await page.hideHighlight();
    await highlight.dispose();

    await expect(heading).toBeVisible();
});

/**
 * Demonstrates page.locator() filters on a live page.
 *
 * `has` and `hasNot` include or exclude elements containing a relative locator.
 * `hasText` and `hasNotText` match or exclude text (strings match substrings;
 * regular expressions are also supported). The inner locators must use the
 * same frame as the outer locator.
 */
test('page example locator', async () => {
    
     const browser = await chromium.launch();

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const checkboxExample = page.locator('div.example', {
        has: page.locator('#checkboxes'),
        hasNot: page.locator('select'),
        hasText: 'Checkboxes',
        hasNotText: 'Text that is not present',
    });

    await expect(checkboxExample).toHaveCount(1);
    await expect(checkboxExample).toContainText('Checkboxes');
    await browser.close();
});

/**
 * Demonstrates getting the page's main frame, separate from its iframes.
 */
test('page example mainFrame', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/iframe');

        const mainFrame = page.mainFrame();
        expect(mainFrame.url()).toBe(page.url());
        expect(mainFrame.parentFrame()).toBeNull();
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates that a popup can identify the page that opened it.
 * opener() returns null for the original page or if its opener has been closed.
 */
test('page example opener', async () => {
        const browser = await chromium.launch();
        const context = await browser.newContext();
        const page = await context.newPage();
    await page.setContent(`
        <button onclick="window.open('about:blank')">Open popup</button>
    `);

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open popup' }).click();
    const popup = await popupPromise;

    expect(await popup.opener()).toBe(page);
    expect(await page.opener()).toBeNull();
    await popup.close();
    await browser.close();
});
/**
 * Demonstrates reading page errors with page.pageErrors().
 *
 * `filter: 'all'` returns stored errors; `filter: 'since-navigation'` returns
 * errors recorded since the latest navigation. The only option is `filter`.
 */
test('page example pageErrors', async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('data:text/html,before');

    const firstError = page.waitForEvent('pageerror');
    await page.evaluate(() => {
        setTimeout(() => {
            throw new Error('before navigation');
        }, 0);
    });
    await firstError;

    await page.goto('data:text/html,after');

    const secondError = page.waitForEvent('pageerror');
    await page.evaluate(() => {
        setTimeout(() => {
            throw new Error('after navigation');
        }, 0);
    });
    await secondError;

    const allErrors = await page.pageErrors({ filter: 'all' });
    const errorsSinceNavigation = await page.pageErrors({ filter: 'since-navigation' });

    expect(allErrors.map((error) => error.message)).toEqual([
        'before navigation',
        'after navigation',
    ]);
    expect(errorsSinceNavigation.map((error) => error.message)).toEqual(['after navigation']);
    await browser.close();
});
/*Pauses script execution. Playwright will stop executing the script and wait for the user to either press the 'Resume' button in the page overlay or to call playwright.resume() in the DevTools console.

User can inspect selectors or perform manual steps while paused. Resume will continue running the original script from the place it was paused.
*/
test('page example pause', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/');
    await page.pause();
    await page.getByText('A/B Testing').click();
    await browser.close();

});

/**
 * Demonstrates generating a PDF in Chromium. Options:
 * `path` saves the PDF to disk; this example writes it to the test's output
 * directory. `pdf()` also returns a Buffer.
 * `format` selects a paper format and overrides `width`/`height`; `width` and
 * `height` set a custom paper size; `landscape` sets orientation; `margin`
 * sets each page edge; `scale` accepts 0.1-2; `pageRanges` selects pages;
 * `printBackground` includes background graphics; `preferCSSPageSize` honors
 * CSS @page sizing; `tagged` creates an accessible PDF; and `outline` embeds
 * the document outline. `displayHeaderFooter` enables `headerTemplate` and
 * `footerTemplate`, which can use the `title`, `url`, `date`, `pageNumber`, and
 * `totalPages` classes.
 */
test('page example pdf', async ({}, testInfo) => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent(`
            <title>PDF example</title>
            <h1>Playwright PDF example</h1>
            <p>This page will be rendered as a PDF.</p>
        `);

        const pdf = await page.pdf({
            path: testInfo.outputPath('page-example.pdf'),
            displayHeaderFooter: true,
            headerTemplate: '<div style="font-size:8px;width:100%;text-align:center"><span class="title"></span></div>',
            footerTemplate: '<div style="font-size:8px;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
            width: '8.27in',
            height: '11.69in',
            landscape: false,
            margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' },
            outline: true,
            pageRanges: '1',
            preferCSSPageSize: false,
            printBackground: true,
            scale: 1,
            tagged: true,
        });

        expect(pdf.length).toBeGreaterThan(0);
    } finally {
        await browser.close();
    }
});

/**
 * Opens the interactive locator picker; click an element to get its Locator.
 * This example requires a visible Chromium browser and has no options.
 */
test('page example pickLocator', async ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium', 'Locator picker example uses Chromium.');

    const browser = await chromium.launch({ headless: false });

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<button>Pick this button</button>');

        const pickedLocator = await page.pickLocator();
        await expect(pickedLocator).toHaveText('Pick this button');
    } finally {
        await browser.close();
    }
});

