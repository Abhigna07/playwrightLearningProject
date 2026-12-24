import { chromium, test, expect } from '@playwright/test'
import path from 'path';


//Page methods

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

test('page example close', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://google.com');
    await page.close();
    console.log('Is page closed :', await page.isClosed());
    await context.close();
    await browser.close();
});

test('page example consoleMessages', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.evaluate(() => console.log('Console Messages'));
        const consoleMessages = await page.consoleMessages();
        expect(consoleMessages.map((message) => message.text())).toContain('Console Messages');
    }
    finally {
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
        await page.dragAndDrop('#draggable1', '#droppable1', { force: true });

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
test('page example pdf', async ({ }, testInfo) => {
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
test('page example pickLocator', async ({ }, testInfo) => {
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

/**
 * Demonstrates removing all listeners for one event type.
 * The `wait` behavior waits for any already-running async listeners to finish.
 * type string (optional)#
options Object (optional)
behavior "wait" | "ignoreErrors" | "default" (optional)#

Specifies whether to wait for already running listeners and what to do if they throw errors:

'default' - do not wait for current listener calls (if any) to finish, if the listener throws, it may result in unhandled error
'wait' - wait for current listener calls (if any) to finish
'ignoreErrors' - do not wait for current listener calls (if any) to finish, all errors thrown by the listeners after removal are silently caught
 */
test('page example removeAllListeners', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    const messages: string[] = [];
    page.on('console', (message) => messages.push(message.text()));

    await page.evaluate(() => console.log('before removal'));
    await page.removeAllListeners('console', { behavior: 'wait' });
    await page.evaluate(() => console.log('after removal'));

    expect(messages).toEqual(['before removal']);
    browser.close();
});

/**
 * Demonstrates unregistering a dialog handler, then dismissing the dialog manually.
 * removeLocatorHandler() takes no additional options.
 */
test('Page example removeLocatorHandler', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.setContent(`
        <div role="dialog" aria-label="Notice">
            <p>A notice is visible.</p>
            <button onclick="this.parentElement.remove()">Dismiss</button>
        </div>
    `);

    const notice = page.getByRole('dialog', { name: 'Notice' });
    await page.addLocatorHandler(notice, async () => {
        await page.getByRole('button', { name: 'Dismiss' }).click();
    });

    await page.removeLocatorHandler(notice);
    await page.getByRole('button', { name: 'Dismiss' }).click();
    await expect(notice).toBeHidden();
    browser.close();
});

/**
 * Demonstrates requesting garbage collection in the page.
 * requestGC() has no options and does not guarantee that any object is collected.
 */
test('Page example requestGC', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.setContent('<p>Request garbage collection</p>');
    await page.requestGC();
    browser.close();
});

/**
 * Demonstrates retrieving the page's recent network requests.
 * requests() returns up to the latest 100 requests and takes no options.
 */
test('Page example requests', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        const url = 'https://the-internet.herokuapp.com/checkboxes';
        await page.goto(url);

        const requests = await page.requests();
        expect(requests.some((request) => request.url() === url)).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates intercepting a request and returning a mock response.
 * The URL matcher accepts a string, glob, RegExp, URLPattern, or predicate.
 * The optional `times` setting limits how often the route is used.
 */
test('Page example route', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.route('https://example.test/greeting', (route) =>
        route.fulfill({
            status: 200,
            contentType: 'text/html',
            body: '<h1>Hello from the route</h1>',
        }),
        { times: 1 },
    );

    await page.goto('https://example.test/greeting');
    await expect(page.getByRole('heading', { name: 'Hello from the route' })).toBeVisible();
    browser.close();
});

/**
 * Demonstrates recording a live response to HAR, then replaying it.
 * Options: `url` filters matched requests; `notFound` controls unmatched ones;
 * `update` records instead of replaying; `updateContent` chooses embedded or
 * attached resources; `updateMode` chooses minimal or full recording.
 */
test('Page example routeFromHAR', async ({ }, testInfo) => {
    const browser = await chromium.launch();
    const harPath = testInfo.outputPath('page-example.har');
    const url = 'https://the-internet.herokuapp.com/checkboxes';

    try {
        const recordingContext = await browser.newContext();
        try {
            const recordingPage = await recordingContext.newPage();
            await recordingPage.routeFromHAR(harPath, { update: true });
            await recordingPage.goto(url);
        } finally {
            await recordingContext.close();
        }

        const replayContext = await browser.newContext();
        try {
            const replayPage = await replayContext.newPage();
            await replayPage.routeFromHAR(harPath, { notFound: 'abort' });
            await replayPage.goto(url);

            await expect(replayPage.getByRole('heading', { name: 'Checkboxes' })).toBeVisible();
        } finally {
            await replayContext.close();
        }
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates mocking a WebSocket connection and echoing a message.
 * The route handles the socket without requiring a real WebSocket server.
 */
test('Page example routeWebSocket', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.routeWebSocket('wss://example.com/ws', (webSocket) => {
            webSocket.onMessage((message) => webSocket.send(`Echo: ${message}`));
        });

        await page.setContent(`
            <div id="message"></div>
            <script>
                const socket = new WebSocket('wss://example.com/ws');
                socket.addEventListener('open', () => socket.send('Hello server'));
                socket.addEventListener('message', event => {
                    document.querySelector('#message').textContent = event.data;
                });
            </script>
        `);

        await expect(page.locator('#message')).toHaveText('Echo: Hello server');
    } finally {
        await browser.close();
    }
});

/**
 * Takes full-page and clipped screenshots, saving them under the test output directory.
 *
 * Options: `animations` disables or allows animations; `caret` hides or preserves the
 * text caret; `clip` captures a specific rectangle; `fullPage` captures the full
 * scrollable page; `mask` covers matching locators and `maskColor` sets that cover's
 * color; `omitBackground` makes PNG screenshots transparent; `path` saves the file
 * (without it, the screenshot is returned as a Buffer); `quality` sets JPEG/WebP
 * quality; `scale` selects CSS or device pixels; `signal` cancels the operation;
 * `style` applies CSS during capture; `timeout` sets the operation timeout; and
 * `type` selects PNG, JPEG, or WebP (otherwise inferred from `path`, defaulting to PNG).
 * `quality` and `omitBackground` do not apply to PNG and JPEG, respectively.
 */
test('Page example screenshot', async ({ }, testInfo) => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext({ viewport: { width: 640, height: 480 } });
        const page = await context.newPage();

        await page.setContent(`
            <style>
                body { min-height: 800px; }
                #private { margin-top: 40px; }
            </style>
            <h1>Screenshot example</h1>
            <p class="dynamic">This text is hidden in the screenshot.</p>
            <p id="private">This text is masked in the screenshot.</p>
        `);

        const controller = new AbortController();
        const fullPageScreenshot = await page.screenshot({
            path: testInfo.outputPath('page-full.png'),
            animations: 'disabled',
            caret: 'hide',
            fullPage: true,
            mask: [page.locator('#private')],
            maskColor: '#00FF00',
            omitBackground: true,
            scale: 'css',
            signal: controller.signal,
            style: '.dynamic { visibility: hidden !important; }',
            timeout: 5000,
            type: 'png',
        });
        expect(fullPageScreenshot.length).toBeGreaterThan(0);

        const clippedScreenshot = await page.screenshot({
            path: testInfo.outputPath('page-clip.jpeg'),
            clip: { x: 0, y: 0, width: 320, height: 240 },
            quality: 70,
            type: 'jpeg',
        });
        expect(clippedScreenshot.length).toBeGreaterThan(0);
    } finally {
        await browser.close();
    }

});

/**
 * Sets the page's HTML directly and verifies the rendered content.
 * `waitUntil` controls when the method considers loading complete (`load`,
 * `domcontentloaded`, `networkidle`, or `commit`; `networkidle` is discouraged).
 * `timeout` sets the maximum wait in milliseconds, and `signal` can cancel the
 * operation with an AbortSignal. The default timeout is 0.
 */
test('page example setContent', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const controller = new AbortController();

        await page.setContent(
            `
                <main>
                    <h1>Welcome</h1>
                    <p>This HTML was added with page.setContent().</p>
                </main>
            `,
            {
                waitUntil: 'domcontentloaded',
                timeout: 5000,
                signal: controller.signal,
            },
        );

        await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
        await expect(page.locator('main p')).toHaveText(
            'This HTML was added with page.setContent().',
        );
    } finally {
        await browser.close();
    }
});

/**
 * Sets the default timeout for page navigation methods.
 * The method takes one argument, `timeout`, in milliseconds; `0` disables the
 * timeout. A timeout passed directly to a navigation call, such as `page.goto`,
 * overrides this default. This page-level setting takes priority over the
 * context's navigation timeout and the page/context general timeout settings.
 */
test('page example setDefaultNavigationTimeout', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        page.setDefaultNavigationTimeout(5000);

        await page.goto('data:text/html,<h1>Navigation complete</h1>', {
            waitUntil: 'domcontentloaded',
        });

        await expect(page.getByRole('heading', { name: 'Navigation complete' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Sets the default timeout for page methods that accept a timeout.
 * The method takes one `timeout` argument in milliseconds; pass `0` to disable
 * the timeout. It has no options object. `setDefaultNavigationTimeout()` takes
 * priority for navigation methods, and a per-call timeout overrides this default.
 */
test('page example setDefaultTimeout', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);

        await page.setContent(`
            <script>
                setTimeout(() => {
                    document.body.innerHTML = '<h1>Ready</h1>';
                }, 100);
            </script>
        `);

        await page.waitForSelector('h1');
        await expect(page.getByRole('heading', { name: 'Ready' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Adds headers to every request initiated by this page.
 * Pass one object whose header values are strings; this method has no separate
 * options object. Header order in outgoing requests is not guaranteed.
 */
test('page example setExtraHTTPHeaders', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.setExtraHTTPHeaders({
            'X-Custom-Header': 'custom-value',
            'X-Test-Mode': 'page-example',
        });

        await page.route('https://example.test/headers', (route) => {
            const headers = route.request().headers();
            return route.fulfill({
                contentType: 'text/html',
                body: `
                    <h1>${headers['x-custom-header']}</h1>
                    <p>${headers['x-test-mode']}</p>
                `,
            });
        });

        await page.goto('https://example.test/headers');
        await expect(page.getByRole('heading', { name: 'custom-value' })).toBeVisible();
        await expect(page.locator('p')).toHaveText('page-example');
    } finally {
        await browser.close();
    }
});

/**
 * Sets the page viewport dimensions. `width` and `height` are required and
 * measured in CSS pixels; this method takes no additional options.
 */
test('page example setViewportSize', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.setViewportSize({ width: 100, height: 120 });

        const viewportSize = await page.evaluate(() => ({
            width: window.innerWidth,
            height: window.innerHeight,
        }));

        expect(viewportSize).toEqual({ width: 100, height: 120 });
    } finally {
        await browser.close();
    }
});

/**
 * Reads the current document title as a string.
 * `page.title()` takes no arguments and has no options.
 */
test('page example title', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.setContent(`
            <!doctype html>
            <html>
                <head><title>Playwright title example</title></head>
                <body><h1>Page title</h1></body>
            </html>
        `);

        const title = await page.title();
        expect(title).toBe('Playwright title example');
    } finally {
        await browser.close();
    }
});

/**
 * Removes a previously registered request route.
 * The URL matcher can be a string/glob, RegExp, URLPattern, or predicate.
 * The optional `handler` removes only that route callback; omit it to remove
 * all handlers for the matcher. There is no separate options object.
 */
test('page example unroute', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://example.test/unroute-me';

        await page.route('https://example.test/**', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Fallback route</h1>',
            }),
        );

        await page.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Specific route</h1>',
            }),
        );

        await page.goto(url);
        await expect(page.getByRole('heading', { name: 'Specific route' })).toBeVisible();

        await page.unroute(url);
        await page.goto('https://example.test/after-unroute');
        await expect(page.getByRole('heading', { name: 'Fallback route' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Removes all page routes, including routes registered with routeFromHAR.
 * The optional `behavior` setting controls in-flight handlers:
 * `default` returns without waiting, `wait` waits for them to finish, and
 * `ignoreErrors` returns without waiting and suppresses their later errors.
 * Omitting the options object uses `default`.
 */
test('page example unrouteAll', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://example.test/unroute-me';

        await page.route('https://example.test/**', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Fallback route</h1>',
            }),
        );

        await page.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Specific route</h1>',
            }),
        );

        await page.goto(url);
        await expect(page.getByRole('heading', { name: 'Specific route' })).toBeVisible();

        await page.unrouteAll({ behavior: 'wait' });

        await page.route('https://example.test/after-unroute', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>New route</h1>',
            }),
        );

        await page.goto('https://example.test/after-unroute');
        await expect(page.getByRole('heading', { name: 'New route' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

test('page example url', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        const url = 'https://the-internet.herokuapp.com/checkboxes';
        await page.goto(url);

        const navigatedURL = await page.url();

        expect(navigatedURL).toEqual(url);
    }
    finally {
        browser.close();
    }

});

test('page example video', async ({ }, testInfo) => {

    const videoPath = testInfo.outputPath('videos')
    const browser = await chromium.launch()
    const context = await browser.newContext({
        recordVideo:
        {
            dir: videoPath
        }

    });

    const page = await context.newPage();
    const video = page.video();
    await page.goto('https://google.com');
    await context.close();
    const savedVideoPath = await video?.path();

    browser.close();



});

test('page example viewPortSize', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.setViewportSize({ width: 100, height: 300 });
    const portSize = await page.viewportSize();
    expect(portSize).toEqual({ width: 100, height: 300 });
    browser.close();

});

/**
 * Waits for a matching download event before clicking the download link.
 * The options object supports `predicate` to filter downloads, `timeout` in
 * milliseconds, and `signal` to cancel the wait. A predicate can also be passed
 * directly as the second argument; omitting options uses the configured timeout.
 */
test('page example waitForEvent', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();

    try {
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/download');

        const controller = new AbortController();
        const downloadEvent = page.waitForEvent('download', {
            predicate: (download) => download.suggestedFilename().endsWith('.pdf'),
            timeout: 10000,
            signal: controller.signal,
        });

        await page.getByRole('link', { name: 'sample.pdf' }).click();
        const download = await downloadEvent;

        expect(download.suggestedFilename()).toBe('sample.pdf');
        expect(await download.failure()).toBeNull();
    } finally {
        await context.close();
        await browser.close();
    }
});

/**
 * Repeatedly evaluates a predicate in the page until it returns a truthy value.
 * The optional `arg` is passed to the predicate before the options object.
 * Options: `polling` is `'raf'` (the default) or an interval in milliseconds;
 * `timeout` is the maximum wait in milliseconds (default `0`, no timeout); and
 * `signal` can cancel the wait without disabling the timeout.
 * The promise resolves to a handle for the predicate's returned value.
 */
test('page example waitForFunction', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.setContent(`
            <p id="status">Waiting</p>
            <script>
                setTimeout(() => {
                    document.querySelector('#status').textContent = 'Ready';
                }, 150);
            </script>
        `);

        const controller = new AbortController();
        const result = await page.waitForFunction(
            () => document.querySelector('#status')?.textContent === 'Ready',
            undefined,
            {
                polling: 100,
                timeout: 5000,
                signal: controller.signal,
            },
        );

        expect(await result.jsonValue()).toBe(true);
        await result.dispose();
    } finally {
        await browser.close();
    }
});

/**
 * Waits for a document load state. `state` can be `load` (the default),
 * `domcontentloaded`, or `networkidle`; `networkidle` is discouraged for tests.
 * The options object supports `timeout` in milliseconds and `signal` to cancel
 * the wait. If the requested state has already occurred, this resolves immediately.
 */
test('page example waitForLoadState', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.route('https://example.test/style.css', (route) =>
            route.fulfill({
                contentType: 'text/css',
                body: 'h1 { color: green; }',
            }),
        );
        await page.route('https://example.test/load-state', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: `
                    <link rel="stylesheet" href="/style.css">
                    <h1>Page loaded</h1>
                `,
            }),
        );

        await page.goto('https://example.test/load-state', { waitUntil: 'commit' });

        const controller = new AbortController();
        await page.waitForLoadState('load', {
            timeout: 5000,
            signal: controller.signal,
        });

        await expect(page.getByRole('heading', { name: 'Page loaded' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Waits for a matching request; start waiting before triggering the action.
 * The matcher can be a URL string, RegExp, or sync/async predicate. The options
 * object supports `timeout` in milliseconds (default 30 seconds; `0` disables it)
 * and `signal` to cancel the wait. A path matcher is resolved against the
 * context's `baseURL`, if configured.
 */
test('page example waitForRequest', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://example.test/request';

        await page.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Mocked response</h1>',
            }),
        );

        const controller = new AbortController();
        const requestPromise = page.waitForRequest(
            (request) => request.url() === url && request.method() === 'GET',
            {
                timeout: 5000,
                signal: controller.signal,
            },
        );

        await page.goto(url);
        const request = await requestPromise;

        expect(request.url()).toBe(url);
        expect(request.method()).toBe('GET');
    } finally {
        await browser.close();
    }
});

/**
 * Waits for a matching response; start waiting before triggering the request.
 * The matcher can be a URL string, RegExp, or sync/async predicate. The options
 * object supports `timeout` in milliseconds (default 30 seconds; `0` disables it)
 * and `signal` to cancel the wait. A path matcher is resolved against the
 * context's `baseURL`, if configured.
 */
test('page example waitForResponse', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://example.test/api/message';
        const payload = { message: 'Hello from the mocked response' };

        await page.route(url, (route) =>
            route.fulfill({
                contentType: 'application/json',
                body: JSON.stringify(payload),
            }),
        );

        const controller = new AbortController();
        const responsePromise = page.waitForResponse(
            (response) => response.url() === url && response.status() === 200,
            {
                timeout: 5000,
                signal: controller.signal,
            },
        );

        await page.goto(url);
        const response = await responsePromise;

        expect(response.status()).toBe(200);
        await expect(response.json()).resolves.toEqual(payload);
    } finally {
        await browser.close();
    }
});

/**
 * Waits for the main frame to navigate to a matching URL.
 * The matcher can be a glob string, RegExp, URLPattern, or predicate; a string
 * without wildcards must match the full URL. Options: `waitUntil` selects
 * `load` (the default), `domcontentloaded`, `networkidle` (discouraged), or
 * `commit`; `timeout` sets the limit in milliseconds; and `signal` cancels the wait.
 */
test('page example waitForUrl', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.route('https://example.test/start', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<a href="/target">Go to target</a>',
            }),
        );
        await page.route('https://example.test/target', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Target page</h1>',
            }),
        );

        await page.goto('https://example.test/start');

        const controller = new AbortController();
        const navigationPromise = page.waitForURL('**/target', {
            waitUntil: 'domcontentloaded',
            timeout: 5000,
            signal: controller.signal,
        });

        await page.getByRole('link', { name: 'Go to target' }).click();
        await navigationPromise;

        await expect(page).toHaveURL('https://example.test/target');
        await expect(page.getByRole('heading', { name: 'Target page' })).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Returns the page's currently running dedicated Web Workers.
 * `page.workers()` takes no arguments and has no options; Service Workers are
 * not included. The example waits for the `worker` event before reading the list.
 */
test('page example workers', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const workerUrl = 'https://example.test/worker.js';

        await page.route(workerUrl, (route) =>
            route.fulfill({
                contentType: 'application/javascript',
                body: 'self.onmessage = event => self.postMessage(event.data);',
            }),
        );
        await page.route('https://example.test/workers', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<script>window.exampleWorker = new Worker("/worker.js");</script>',
            }),
        );

        const workerEvent = page.waitForEvent('worker', { timeout: 5000 });
        await page.goto('https://example.test/workers');
        const worker = await workerEvent;

        expect(page.workers()).toContain(worker);
        expect(worker.url()).toBe(workerUrl);
    } finally {
        await browser.close();
    }
});

//Properties

/**
 * Controls the page's built-in clock for deterministic date and timer behavior.
 * `page.clock.install()` replaces the page's time with a fixed starting time;
 * `fastForward()` advances timers and the clock by the supplied milliseconds.
 * Other clock methods include `pauseAt()`, `resume()`, `runFor()`,
 * `setFixedTime()`, and `setSystemTime()`.
 */
test('page example clock', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const startTime = new Date('2024-01-01T00:00:00.000Z');

        await page.clock.install({ time: startTime });
        await page.clock.pauseAt(new Date(startTime.getTime() + 1000));
        await page.setContent(`
            <div id="current-time"></div>
            <div id="timer-result">Waiting</div>
            <script>
                document.querySelector('#current-time').textContent = Date.now();
                setTimeout(() => {
                    document.querySelector('#timer-result').textContent = 'Timer fired';
                }, 1000);
            </script>
        `);

        await expect(page.locator('#current-time')).toHaveText(
            String(startTime.getTime() + 1000),
        );
        await expect(page.locator('#timer-result')).toHaveText('Waiting');

        await page.clock.fastForward(1000);

        await expect(page.locator('#timer-result')).toHaveText('Timer fired');
        await expect.poll(() =>
            page.evaluate(() => Date.now()),
        ).toBe(startTime.getTime() + 2000);
    } finally {
        await browser.close();
    }

});

/**
 * Collects JavaScript and CSS coverage for a page.
 * `page.coverage.startJSCoverage()` starts recording JavaScript execution,
 * while `startCSSCoverage()` starts recording stylesheet usage.
 * `resetOnNavigation` controls whether coverage is reset after navigation,
 * and the matching `stop...Coverage()` methods return entries with source URLs
 * and execution ranges.
 */
test('page example coverage', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();

        await page.route('https://example.test/coverage-app', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: `
                    <!doctype html>
                    <html>
                        <head>
                            <link rel="stylesheet" href="/coverage.css">
                        </head>
                        <body>
                            <button id="coverage-button">Run covered code</button>
                            <p id="coverage-result">Not run</p>
                            <script src="/coverage.js"></script>
                        </body>
                    </html>
                `,
            }),
        );
        await page.route('https://example.test/coverage.css', (route) =>
            route.fulfill({
                contentType: 'text/css',
                body: `
                    #coverage-button { color: red; }
                    #unused-rule { display: none; }
                `,
            }),
        );
        await page.route('https://example.test/coverage.js', (route) =>
            route.fulfill({
                contentType: 'application/javascript',
                body: `
                    document.querySelector('#coverage-button').addEventListener('click', () => {
                        document.querySelector('#coverage-result').textContent = 'Covered';
                    });
                `,
            }),
        );

        await page.coverage.startJSCoverage({ reportAnonymousScripts: false });
        await page.coverage.startCSSCoverage({ resetOnNavigation: true });

        await page.goto('https://example.test/coverage-app');
        await page.getByRole('button', { name: 'Run covered code' }).click();
        await expect(page.locator('#coverage-result')).toHaveText('Covered');

        const jsCoverage = await page.coverage.stopJSCoverage();
        const cssCoverage = await page.coverage.stopCSSCoverage();

        expect(jsCoverage.some((entry) =>
            entry.url.endsWith('/coverage.js'),
        )).toBe(true);
        expect(cssCoverage.some((entry) =>
            entry.url.endsWith('/coverage.css'),
        )).toBe(true);
    } finally {
        await browser.close();
    }
});

// KEYBOARD,LOCALSTOARGE,MOUSE,REQUEST,SCREENCAST,SESSIONSTORAGE,TOUCHSCREEN,WEBMCP REFER TO THESE METHOD USEAGES IN ITS INDIVIDUAL CLASSES.

//

test('page example onclose', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await browser.newPage();
        await page.goto('https://google.com');
        page.on('close', () => console.log('Page closed'));
        page.close();
    }
    finally {
        browser.close();
    }
});

/**
 * Demonstrates listening for console messages emitted by the page.
 * `page.on('console', handler)` calls the handler once for each console event.
 * Initialize the message array before registering the listener, and keep
 * listening until the page has emitted the expected messages.
 */
test('page example onconsole', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const messages: string[] = [];

        page.on('console', (message) => messages.push(message.text()));

        await page.setContent('<h1>Console example</h1>');
        await page.evaluate(() => console.log('I am message 1'));
        await page.evaluate(() => console.log('I am message 2'));

        await expect.poll(() => messages).toEqual([
            'I am message 1',
            'I am message 2',
        ]);
    } finally {
        await browser.close();
    }
});

/**
 * Registers a handler for a page renderer crash and triggers one in Chromium
 * through the DevTools Protocol.
 */
test('page example oncrash', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        page.on('crash', (crashedPage) => {
            console.log(`Page crashed: ${crashedPage.url()}`);
        });

        const crashEvent = page.waitForEvent('crash', { timeout: 5000 });
        const cdpSession = await page.context().newCDPSession(page);
        void cdpSession.send('Page.crash').catch(() => {
            // The renderer may exit before the CDP command receives a response.
        });
        await crashEvent;
    } finally {
        await browser.close();
    }
});

test('page example ondialog', async () => {

    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('dialog', (dialog) => {
            console.log(dialog.message());
            dialog.accept();
        });
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    }
    finally {
        browser.close;

    }

});

// emitted on dialog.dismiss() or dialog,accept();
test('page example ondialogclosed', async () => {

    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('dialog', (dialog) => {
            console.log(dialog.message());
            dialog.dismiss();
        });
        page.on('dialogclosed', () => console.log('Dialog closed'));
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

    }
    finally {
        browser.close;
    }

});

test('page example ondomcontentloaded', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('domcontentloaded', () => console.log('dom loaded'));
        await page.goto('https://the-internet.herokuapp.com/', { waitUntil: 'domcontentloaded' });
    }
    finally {
        await browser.close();
    }
});

test('page example ondownload', async () => {
    const browser = await chromium.launch();
    let downloadedFilename = '';
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('download', (download) => downloadedFilename = download.suggestedFilename());
        await page.goto('https://the-internet.herokuapp.com/download');
        await page.getByText('sample.csv').click();
        expect.poll(() => downloadedFilename).toBe('sample.csv');
    }
    finally {
        browser.close();
    }
});

test('page example onfilechooser', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const fileChooserHandled = new Promise<void>((resolve, reject) => {
            page.on('filechooser', (fileChooser) =>
                fileChooser.setFiles(path.join(__dirname, '..', 'text.txt')).then(
                    resolve,
                    reject,
                ),
            );
        });
        await page.goto('https://the-internet.herokuapp.com/upload');
        await page.locator('#file-upload').click();
        await fileChooserHandled;
    }

    finally {
        await browser.close();
    }

});

/**
 * Demonstrates listening for frames added to a page while visiting a page
 * that contains an iframe.
 */
test('page example onframeattached', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const attachedFrames: string[] = [];

        page.on('frameattached', (frame) => {
            attachedFrames.push(frame.url());
        });

        await page.goto('https://the-internet.herokuapp.com/iframe');
        await expect.poll(() => attachedFrames.length).toBeGreaterThan(0);
        expect(page.frames().length).toBeGreaterThan(1);
    } finally {
        await browser.close();
    }
});

/**
 * Listens for a frame being detached by removing the iframe from a page
 * that contains one.
 */
test('page example onframedetached', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        await page.goto('https://the-internet.herokuapp.com/iframe', {
            waitUntil: 'domcontentloaded',
            timeout: 10000,
        });
        const iframe = page.locator('iframe').first();
        await expect(iframe).toBeAttached();
        await expect.poll(() => page.frames().length, { timeout: 10000 }).toBeGreaterThan(1);

        let frameDetached = false;
        page.on('framedetached', () => {
            frameDetached = true;
        });
        await iframe.evaluate((element) => element.remove());
        await expect.poll(() => frameDetached, { timeout: 5000 }).toBe(true);

        expect(page.frames()).toHaveLength(1);
    } finally {
        await browser.close();
    }
});

/**
 * Listens for the iframe navigation on The Internet's TinyMCE page and checks
 * the child frame's URL reported by the event.
 */
test('page example onframenavigated', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        let navigatedFrameUrl: string | undefined;

        page.on('framenavigated', (frame) => {
            if (frame !== page.mainFrame() && frame.url() === 'about:srcdoc') {
                navigatedFrameUrl = frame.url();
            }
        });

        await page.goto('https://the-internet.herokuapp.com/iframe', {
            waitUntil: 'commit',
        });

        await expect.poll(() => navigatedFrameUrl, { timeout: 15000 }).toBe('about:srcdoc');
    } finally {
        await browser.close();
    }
});

test('page example onload', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('domcontentloaded', () => console.log('on page load'));
        await page.goto('https://the-internet.herokuapp.com/', { waitUntil: 'load' });
    }
    finally {
        await browser.close();
    }
});

/**
 * Captures the uncaught JavaScript error raised on load by The Internet's
 * JavaScript-error example page.
 */
test('page example onpageerror', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const pageErrors: string[] = [];

        page.on('pageerror', (error) => {
            pageErrors.push(error.message);
        });

        await page.goto('https://the-internet.herokuapp.com/javascript_error');

        await expect.poll(() =>
            pageErrors.some((message) => message.includes('xyz')),
        ).toBe(true);
    } finally {
        await browser.close();
    }
});

test('page example onpopup', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        let popupPage: typeof page | undefined;
        page.on('popup', (pageValue) => {
            popupPage = pageValue;
        });
        await page.goto('https://the-internet.herokuapp.com/windows');
        await page.getByRole('link', { name: 'Click Here' }).click();
        await expect.poll(() => popupPage?.url(), { timeout: 15000 }).toBe(
            'https://the-internet.herokuapp.com/windows/new',
        );
    }
    finally {
        await browser.close();
    }

});

test('page example onrequest', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        page.on('request', (request) => {
            if (request.url() === 'https://the-internet.herokuapp.com/download') {
                console.log('request loaded')
            }
        })
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByText('File Download', { exact: true }).click();

    }



    finally {
        browser.close();
    }

});

//HTTP Error responses, such as 404 or 503, are still successful responses from HTTP standpoint, so request will complete with page.on('requestfinished') event and not with page.on('requestfailed'). A request will only be considered failed when the client cannot get an HTTP response from the server, e.g. due to network error net::ERR_FAILED.
test('page example onrequestfailed', async () => {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const failedRequestUrls: string[] = [];

        page.on('requestfailed', (request) => {
            failedRequestUrls.push(request.url());
        });

        await context.setOffline(true);
        await expect(page.goto('https://google.com')).rejects.toThrow(
            'ERR_INTERNET_DISCONNECTED',
        );
        expect(failedRequestUrls.some((url) => url.startsWith('https://google.com'))).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Records completed network requests while loading a real website.
 */
test('page example onrequestfinished', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://the-internet.herokuapp.com/';
        const finishedRequests: string[] = [];

        page.on('requestfinished', (request) => {
            finishedRequests.push(request.url());
        });

        await page.goto(url);
        await expect.poll(() => finishedRequests).toContain(url);
    } finally {
        await browser.close();
    }
});

/**
 * Captures the HTTP response for a real website and checks its status.
 */
test('page example onresponse', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const url = 'https://the-internet.herokuapp.com/';
        let status: number | undefined;

        page.on('response', (response) => {
            if (response.url() === url) {
                status = response.status();
            }
        });

        await page.goto(url);
        await expect.poll(() => status).toBe(200);
    } finally {
        await browser.close();
    }
});

/**
 * Captures a WebSocket connection initiated by the page to a public echo server.
 */
test('page example onwebsocket', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const websocketUrl = 'wss://ws.postman-echo.com/raw';
        let observedWebSocketUrl: string | undefined;

        page.on('websocket', (webSocket) => {
            observedWebSocketUrl = webSocket.url();
        });

        await page.evaluate((url) => {
            new WebSocket(url);
        }, websocketUrl);

        await expect.poll(() => observedWebSocketUrl).toBe(websocketUrl);
    } finally {
        await browser.close();
    }
});

/**
 * Captures the dedicated Web Worker started by MDN's public worker demo.
 */
test('page example onworker', async () => {
    const browser = await chromium.launch();

    try {
        const page = await browser.newPage();
        const workerUrls: string[] = [];
        const expectedWorkerUrl =
            'https://mdn.github.io/dom-examples/web-workers/simple-web-worker/worker.js';

        page.on('worker', (worker) => {
            workerUrls.push(worker.url());
        });

        await page.goto('https://mdn.github.io/dom-examples/web-workers/simple-web-worker/');
        await expect.poll(() => workerUrls).toContain(expectedWorkerUrl);
    } finally {
        await browser.close();
    }
});