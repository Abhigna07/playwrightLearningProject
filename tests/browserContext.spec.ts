import {chromium, expect, test} from '@playwright/test';
import {createServer} from 'node:http';

// Methods of the BrowserContext class

test('Browser context addCookies', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const expires = Math.floor(Date.now() / 1000) + 3600;
        await context.addCookies([
            {
                name: 'demo-session',
                value: 'abc123',
                url: 'https://example.com',
                expires,
                httpOnly: false,
                secure: true,
                sameSite: 'Lax',
            },
            {
                name: 'partitioned-session',
                value: 'partitioned123',
                domain: 'example.com',
                path: '/',
                expires,
                httpOnly: true,
                secure: true,
                sameSite: 'None',
                partitionKey: 'https://example.com',
            },
        ]);

        const cookies = await context.cookies('https://example.com/');
        expect(cookies).toEqual(expect.arrayContaining([
            expect.objectContaining({
                name: 'demo-session',
                value: 'abc123',
                domain: 'example.com',
                path: '/',
                expires,
                httpOnly: false,
                secure: true,
                sameSite: 'Lax',
            }),
            expect.objectContaining({
                name: 'partitioned-session',
                value: 'partitioned123',
                domain: 'example.com',
                path: '/',
                expires,
                httpOnly: true,
                secure: true,
                sameSite: 'None', // "Strict" | "Lax" | "None" (optional)
                partitionKey: 'https://example.com',
            }),
        ]));

        const page = await context.newPage();
        await page.route('**/*', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<title>Cookie test</title>',
            }),
        );
        await page.goto('https://example.com/');

        const cookie = await page.evaluate(() => document.cookie);
        expect(cookie).toContain('demo-session=abc123');
    } finally {
        await browser.close();
    }
});

/**
 * Runs a script in every page created in this context before the page's own scripts.
 * This example sets a window property and verifies it on a new page.
 */
test('Browser context initScript', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.addInitScript(() => {
            document.title = 'Initialized by init script';
        });

        const page = await context.newPage();
        await expect(page).toHaveTitle('Initialized by init script');
    } finally {
        await browser.close();
    }
});

test('Browser context browser', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        expect(context.browser()).toBe(browser);
    } finally {
        await browser.close();
    }
});

test('Browser context clearCookies', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.addCookies([
            {
                name: 'test-cookie',
                value: 'test-value',
                url: 'https://example.com',
            },
        ]);

        const cookies = await context.cookies('https://example.com/');
        expect(cookies).toEqual(expect.arrayContaining([
            expect.objectContaining({
                name: 'test-cookie',
                value: 'test-value',
            }),
        ]));

        await context.clearCookies();// clears all cookies in the context
        // domian, name and path are optional, if not provided, all cookies will be cleared

        const clearedCookies = await context.cookies('https://example.com/');
        expect(clearedCookies).toEqual([]);
    } finally {
        await browser.close();
    }
});

/**
 * Permission names include 'geolocation', 'camera', 'microphone', and 'notifications'.
 * Support varies by browser and version; clearPermissions removes this context's overrides.
 */
test('Browser context clearPermissions', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.grantPermissions(['geolocation'], {origin: 'https://example.com'});

        const page = await context.newPage();
        await page.route('**/*', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<title>Permission test</title>',
            }),
        );
        await page.goto('https://example.com/');

        const getGeolocationPermissionState = () =>
            page.evaluate(async () => (await navigator.permissions.query({name: 'geolocation'})).state);
        expect(await getGeolocationPermissionState()).toBe('granted');

        await context.clearPermissions();
        expect(await getGeolocationPermissionState()).toBe('prompt');
    } finally {
        await browser.close();
    }
});

test('Browser context close', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  browser.on('disconnected', () => console.log('Browser disconnected'));
  await context.close();
  await browser.close();
});

test('Browser context cookies', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    try {
        await context.addCookies([{name: 'test-cookie', value: 'test-value', url: 'https://example.com'}]);
        const cookies = await context.cookies('https://example.com/');// Get cookies for a specific URL
        //const cookies = await context.cookies(); // Get all cookies in the context
        expect(cookies).toEqual(expect.arrayContaining([expect.objectContaining({name: 'test-cookie', value: 'test-value'})]));
    } finally {
        await browser.close();
    }
});

/**
 * Exposes a Node.js callback as a function on every page in the context.
 * The callback receives information about the page that called it.
 * The first argument of the callback function contains information about the caller: { browserContext: BrowserContext, page: Page, frame: Frame }.
 */
test('Browser context exposeBinding', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.exposeBinding('pageURL', ({page}) => page.url());

        const page = await context.newPage();
        await page.setContent(`
            <button onclick="showPageURL()">Show page URL</button>
            <div id="result"></div>
            <script>
                async function showPageURL() {
                    document.querySelector('#result').textContent = await window.pageURL();
                }
            </script>
        `);

        await page.getByRole('button', {name: 'Show page URL'}).click();
        await expect(page.locator('#result')).toHaveText('about:blank');
    } finally {
        await browser.close();
    }
});

/**
 * Exposes a Node.js function as a promise-returning function on every page in the context.
 */
test('Browser context exposeFunction', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.exposeFunction('getGreeting', (name: string) => `Hello, ${name}!`);

        const page = await context.newPage();
        await page.setContent(`
            <button onclick="showGreeting()">Get greeting</button>
            <div id="result"></div>
            <script>
                async function showGreeting() {
                    document.querySelector('#result').textContent =
                        await window.getGreeting('Playwright');
                }
            </script>
        `);

        await page.getByRole('button', {name: 'Get greeting'}).click();
        await expect(page.locator('#result')).toHaveText('Hello, Playwright!');
    } finally {
        await browser.close();
    }
});

test('Browser context grantPermissions', async () => {
    const browser = await chromium.launch();
    try{

        const context = await browser.newContext();
        await context.grantPermissions(['geolocation'], {origin: 'https://example.com'});
        const page = await context.newPage();
        await page.route('**/*', (route) => route.fulfill({
            contentType: 'text/html',
            body: '<title>Permission test</title>'
        }));
         const permissionState = ()=>
        page.evaluate(async ()=>(await navigator.permissions.query({'name': 'geolocation'})).state);
        await page.goto('https://example.com/');
        expect(await permissionState()).toBe('granted');
    } finally {
        await browser.close();
    }
});

test('Browser context isClosed', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        expect(context.isClosed()).toBe(false);
        await context.close();
        expect(context.isClosed()).toBe(true);
    } finally {
        await browser.close();
    }
});

test('Browser context newCDPSession', async () => {
    const browser = await chromium.launch();
    try
    {const context = await browser.newContext();
     const page = await context.newPage();
     const cdpSession = await context.newCDPSession(page);
     const version = await cdpSession.send('Browser.getVersion');
     console.log('Browser CDP version:', version);
     expect(version.product).toContain('Chrome');
    }
    finally {
        await browser.close();
    }
});

test('Browser context newPage', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const backgroundPage = await context.newPage({background : true});//Whether to open the page in the background, without selecting it and bringing it to front. Defaults to false.
        await page.goto('https://playwright.dev/');
        await backgroundPage.goto('https://google.com/');
        await expect(page).toHaveTitle(/Playwright/);
    } finally {
        await browser.close();
    }
});

test('Browser context pages', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page1 = await context.newPage();
        const page2 = await context.newPage();
        const pages = context.pages();
        expect(pages).toEqual(expect.arrayContaining([page1, page2]));
        expect(pages.length).toBe(2);
    }
    finally {
        await browser.close();
    }
});

/**
 * Removes listeners for the specified event from the context.
 */
test('Browser context removeAllListeners', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let pageEventCount = 0;
        context.on('page', () => pageEventCount++);

        await context.removeAllListeners('page');
        await context.newPage();

        expect(pageEventCount).toBe(0);
    } finally {
        await browser.close();
    }
});

test('Browser context route', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.route('https://example.com/', (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Request intercepted</h1>',
            }),
        );

        const page = await context.newPage();
        await page.goto('https://example.com/');
        await expect(page.getByRole('heading', {name: 'Request intercepted'})).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Replays responses saved in a HAR file instead of relying on live network responses.
 * This makes tests more predictable when the original service is slow or unavailable.
 */
test('Browser context routeFromHar', async ({}, testInfo) => {
    const harPath = testInfo.outputPath('route-from-har.har');
    const browser = await chromium.launch();
    try {
        const recordingContext = await browser.newContext({
            recordHar: {
                path: harPath,
                content: 'embed',
            },
        });
        try {
            const recordingPage = await recordingContext.newPage();
            await recordingPage.goto('https://example.com/');
        } finally {
            await recordingContext.close();
        }

        const replayContext = await browser.newContext();
        try {
            await replayContext.routeFromHAR(harPath);
            const replayPage = await replayContext.newPage();
            await replayPage.goto('https://example.com/');
            await expect(replayPage.locator('body')).toContainText(
                'This domain is for use in documentation examples',
            );
        } finally {
            await replayContext.close();
        }
    } finally {
        await browser.close();
    }
});

/**
 * Mocks WebSocket traffic so a real WebSocket server is not needed in the test.
 */
test('Browser context routeWebSocket', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.routeWebSocket('wss://example.com/ws', (webSocket) => {
            webSocket.onMessage((message) => webSocket.send(`Echo: ${message}`));
        });

        const page = await context.newPage();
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
 * Returns the service workers currently running in this browser context.
 * This example registers a worker and checks that its URL appears in the list.
 */
test('Browser context serviceWorkers', async () => {
    const server = createServer((request, response) => {
        if (request.url === '/sw.js') {
            response.writeHead(200, {'Content-Type': 'text/javascript'});
            response.end('self.addEventListener("install", event => self.skipWaiting());');
            return;
        }

        response.writeHead(200, {'Content-Type': 'text/html'});
        response.end('<!doctype html><title>Service worker test</title>');
    });
    await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });

    try {
        const address = server.address();
        if (!address || typeof address === 'string') {
            throw new Error('Could not determine the local test server address');
        }

        const browser = await chromium.launch();
        try {
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${address.port}/`);
            await page.evaluate(async () => {
                await navigator.serviceWorker.register('/sw.js');
            });

            await expect.poll(() => context.serviceWorkers().length).toBe(1);
            expect(context.serviceWorkers()[0].url()).toBe(
                `http://127.0.0.1:${address.port}/sw.js`,
            );
        } finally {
            await browser.close();
        }
    } finally {
        await new Promise<void>((resolve, reject) => {
            server.close((error) => error ? reject(error) : resolve());
        });
    }
});
/*
This setting will change the default maximum navigation time for the following methods and related shortcuts:

page.goBack()
page.goForward()
page.goto()
page.reload()
page.setContent()
page.waitForNavigation()
note
page.setDefaultNavigationTimeout() and page.setDefaultTimeout() take priority over browserContext.setDefaultNavigationTimeout().
*/
test('Browser context setDefaultNavigationTimeout', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        context.setDefaultNavigationTimeout(5000); // Set navigation timeout to 5 seconds
        const page = await context.newPage();
        await expect(page.goto('https://playwright.dev/')).resolves.not.toThrow();
    } finally {
        await browser.close();
    }
});

/**
 * Sets the default timeout for Playwright operations that accept a timeout.
 * The wait below uses this context timeout because no per-call timeout is provided.
 * This setting will change the default maximum time for all the methods accepting timeout option.

note
page.setDefaultNavigationTimeout(), page.setDefaultTimeout() and browserContext.setDefaultNavigationTimeout() take priority over browserContext.setDefaultTimeout().
 */
test('Browser context setDefaultTimeout', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        context.setDefaultTimeout(5000);
        const page = await context.newPage();
        await page.setContent(`
            <script>
                setTimeout(() => {
                    document.body.innerHTML = '<h1>Ready</h1>';
                }, 100);
            </script>
        `);

        await page.waitForSelector('h1');
        await expect(page.getByRole('heading', {name: 'Ready'})).toBeVisible();
    } finally {
        await browser.close();
    }
});

test('Browser context setExtraHTTPHeaders', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.setExtraHTTPHeaders({'X-Custom-Header': 'custom-value'});
        await context.route('https://example.com/', (route) => {
            const customHeader = route.request().headers()['x-custom-header'];
            return route.fulfill({
                contentType: 'text/html',
                body: `<h1>${customHeader}</h1>`,
            });
        });

        const page = await context.newPage();
        await page.goto('https://example.com/');
        await expect(page.getByRole('heading', {name: 'custom-value'})).toBeVisible();
    } finally {
        await browser.close();
    }
});

test('Browser context setGeoLocation', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.grantPermissions(['geolocation'], {
            origin: 'https://the-internet.herokuapp.com',
        });
        await context.setGeolocation({latitude: 37.7749, longitude: -122.4194, accuracy: 100});

        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/geolocation');
        await page.getByRole('button', {name: 'Where am I?'}).click();

        await expect(page.locator('#lat-value')).toHaveText('37.7749');
        await expect(page.locator('#long-value')).toHaveText('-122.4194');
    } finally {
        await browser.close();
    }
});

test('Browser context setHttpCredentials', async () => {
    const browser = await chromium.launch();
    try{

        const context = await browser.newContext();
        await context.setHTTPCredentials({username: 'admin', password: 'admin'});
        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/basic_auth');
        await expect(page.locator('p')).toHaveText(
            'Congratulations! You must have the proper credentials.',
        );
    }
    finally {
        await browser.close();
    }
});

/**
 * Uses the first credentials entry matching the request origin.
 * An entry without an origin matches any authentication challenge, so keep it last as a fallback.
 */
test('Browser context setHttpCredentials for multiple origins', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.setHTTPCredentials([
            {
                origin: 'https://the-internet.herokuapp.com',
                username: 'admin',
                password: 'admin',
            },
            {username: 'fallback-user', password: 'fallback-password'},
        ]);

        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/basic_auth');
        await expect(page.locator('p')).toHaveText(
            'Congratulations! You must have the proper credentials.',
        );
    } finally {
        await browser.close();
    }
});

test('Browser context setOffline', async () => {
    const browser = await chromium.launch();
    try{
        const context = await browser.newContext();
        await context.setOffline(true);
        const page = await context.newPage();
        await expect(page.goto('https://playwright.dev/')).rejects.toThrowError(/net::ERR_INTERNET_DISCONNECTED/);
    }
    finally {
        await browser.close();
    }
});

/**
 * Logs in to a demo website, saves its authentication state, and restores it
 * in a new context to open the protected page without logging in again.
 */
test('Browser context storageState and setStorageState', async () => {
    const browser = await chromium.launch();
    try {
        const loginContext = await browser.newContext();
        const loginPage = await loginContext.newPage();
        await loginPage.goto('https://the-internet.herokuapp.com/login');
        await loginPage.locator('#username').fill('tomsmith');
        await loginPage.locator('#password').fill('SuperSecretPassword!');
        await loginPage.getByRole('button', {name: 'Login'}).click();
        await expect(
            loginPage.getByRole('heading', {name: 'Secure Area', exact: true}),
        ).toBeVisible();

        const state = await loginContext.storageState();
        const restoredContext = await browser.newContext();
        await restoredContext.setStorageState(state);

        const restoredPage = await restoredContext.newPage();
        await restoredPage.goto('https://the-internet.herokuapp.com/secure');
        await expect(
            restoredPage.getByRole('heading', {name: 'Secure Area', exact: true}),
        ).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Removes a context route so matching requests are sent to the website normally again.
 */
test('Browser context unroute', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const url = 'https://example.com/';
        await context.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Intercepted response</h1>',
            }),
        );

        const page = await context.newPage();
        await page.goto(url);
        await expect(page.getByRole('heading', {name: 'Intercepted response'})).toBeVisible();

        await context.unroute(url);
        await page.goto(url);
        await expect(page).toHaveTitle('Example Domain');
    } finally {
        await browser.close();
    }
});

/**
 * Removes all routes registered on this context.
 * Subsequent matching requests are sent to the website without interception.
 * `behavior` can be `'default'`, `'wait'`, or `'ignoreErrors'`. Use `'wait'` to let
 * already-running route handlers finish before removing the routes.
 */
test('Browser context unrouteAll', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const routes = [
            {url: 'https://example.com/', response: 'First intercepted response'},
            {url: 'https://example.com/?route=second', response: 'Second intercepted response'},
        ];
        for (const routeToMock of routes) {
            await context.route(
                (url) => url.href === routeToMock.url,
                (route) =>
                    route.fulfill({
                        contentType: 'text/html',
                        headers: {'cache-control': 'no-store'},
                        body: `<h1>${routeToMock.response}</h1>`,
                    }),
            );
        }

        const page = await context.newPage();
        for (const routeToMock of routes) {
            await page.goto(routeToMock.url);
            await expect(page.getByRole('heading', {name: routeToMock.response})).toBeVisible();
        }

        await context.unrouteAll({behavior: 'wait'});
        for (const routeToMock of routes) {
            await page.goto(routeToMock.url);
            await expect(page).toHaveTitle('Example Domain');
        }
    } finally {
        await browser.close();
    }
});

/**
 * Waits for a popup page event matching the target URL. The timeout limits how
 * long Playwright waits for that event.
 */
test('Browser context waitForEvent', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const popupUrl = 'https://the-internet.herokuapp.com/windows/new';
        const opener = await context.newPage();
        await opener.goto('https://the-internet.herokuapp.com/windows');
        const pagePromise = context.waitForEvent('page', {
            predicate: (page) => page.url() === popupUrl,
            timeout: 5000,
        });
        await opener.getByRole('link', {name: 'Click Here'}).click();

        const popup = await pagePromise;
        await expect(popup.getByRole('heading', {name: 'New Window'})).toBeVisible();
        expect(popup.url()).toBe(popupUrl);
    } finally {
        await browser.close();
    }
});

// Properties of the BrowserContext
/**
 * Mocks time for every page in the context. This example sets a known time,
 * advances the clock by one second, and checks the page's Date.now() value.
 */
test('Browser context properties clock', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const startTime = new Date('2024-01-01T00:00:00.000Z');
        await context.clock.install({time: startTime});

        const page = await context.newPage();
        const initialTime = await page.evaluate(() => Date.now());
        await context.clock.fastForward(1000);
        const advancedTime = await page.evaluate(() => Date.now());

        expect(initialTime).toBe(startTime.getTime());
        expect(advancedTime).toBe(startTime.getTime() + 1000);
    } finally {
        await browser.close();
    }
});

/**
 * Creates a virtual WebAuthn passkey for an RP, installs the authenticator,
 * and verifies the credential is available in the context.
 */
test('Browser context properties credentials', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const credential = await context.credentials.create('example.com');
        await context.credentials.install();

        const credentials = await context.credentials.get({rpId: 'example.com'});
        expect(credentials).toEqual([credential]);
    } finally {
        await browser.close();
    }
});

/** Pauses the next page action, then resumes it through the context debugger. */
test('Browser context properties debugger', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const paused = new Promise<void>((resolve) => {
            context.debugger.once('pausedstatechanged', resolve);
        });

        await context.debugger.requestPause();
        const evaluation = page.evaluate(() => 'continued');
        await paused;
        await context.debugger.resume();
        expect(await evaluation).toBe('continued');
    } finally {
        await browser.close();
    }
});

/**
 * context.request sends API requests using the browser context's cookies.
 */
test('Browser context properties request', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.addCookies([
            {
                name: 'demo-session',
                value: 'abc123',
                url: 'https://httpbin.org',
            },
        ]);

        const response = await context.request.get('https://httpbin.org/cookies');
        expect(response.ok()).toBe(true);
        expect(await response.json()).toEqual({
            cookies: {'demo-session': 'abc123'},
        });
    } finally {
        await browser.close();
    }
});

/**
 * Records browser actions, screenshots, and DOM snapshots in a trace ZIP for later inspection.
 */
test('Browser context properties tracing', async ({}, testInfo) => {
    const tracePath = testInfo.outputPath('context-trace.zip');
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        await context.tracing.start({screenshots: true, snapshots: true});
        try {
            const page = await context.newPage();
            await page.setContent('<h1>Tracing example</h1>');
            await expect(page.getByRole('heading', {name: 'Tracing example'})).toBeVisible();
        } finally {
            await context.tracing.stop({path: tracePath});
        }
    } finally {
        await browser.close();
    }

});

// Events of the BrowserContext class

test('Browser context close event', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let closed = false;
        context.on('close', () => {
            closed = true;
        });
        await context.close();
        expect(closed).toBe(true);
    } finally {
        await browser.close();
    }   
});

test('Browser context console event', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        context.on('console', (msg)=> console.log(`Console message: ${msg.text()}`));
        const page = await context.newPage();
        await page.evaluate(() => console.log('Hello from the page!'));
    } finally {
        await browser.close();
    }
});

test('Browser context dialog event', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let dialogType = '';
        let dialogMessage = '';
        context.on('dialog', (dialog) => {
            console.log(`Dialog message: ${dialog.message()}`);
            console.log(`Dialog type: ${dialog.type()}`);
            dialogType = dialog.type();
            dialogMessage = dialog.message();
            return dialog.dismiss();
        });

        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        await page.getByRole('button', {name: 'Click for JS Confirm'}).click();

        expect(dialogType).toBe('confirm');
        expect(dialogMessage).toBe('I am a JS Confirm');
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
    } finally {
        await browser.close();
    }
});

test('Browser context dialogclosed event', async ({}, testInfo) => {
   const videoDir = testInfo.outputPath('videos');
   const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            recordVideo: {dir: videoDir, size: {width: 800, height: 600}},
        });
        let handledDialogMessage = '';
        let dialogClosedMessage = '';
        let dialogClosed = false;
        context.on('dialog', async (dialog) => {
            handledDialogMessage = dialog.message();
            await dialog.accept();
        });
        context.on('dialogclosed', (dialog) => {
            dialogClosedMessage = dialog.message();
            dialogClosed = true;
        });
        const page = await context.newPage();
        const video = page.video();
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        await page.getByRole('button', {name: 'Click for JS Alert'}).click();

        expect(handledDialogMessage).toBe('I am a JS Alert');
        expect(dialogClosed).toBe(true);
        expect(dialogClosedMessage).toBe('I am a JS Alert');
        await context.close();
        const videoPath = await video?.path();
    } finally {
        await browser.close();
    }
});

test('Browser context download event', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({acceptDownloads: true});
        let downloadedFilename = '';
        context.on('download', (download) => {
            downloadedFilename = download.suggestedFilename();
        });

        const page = await context.newPage();
        await page.goto('https://the-internet.herokuapp.com/download');
        await page.getByRole('link', {name: 'sample.csv'}).click();

        await expect.poll(() => downloadedFilename).toBe('sample.csv');
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a frame is attached to any page in the context.
 */
test('Browser context onframeattached', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        let childFrameAttached = false;

        context.on('frameattached', (frame) => {
            if (frame.parentFrame() === page.mainFrame()) {
                childFrameAttached = true;
            }
        });

        await page.setContent('<iframe srcdoc="<p>Frame content</p>"></iframe>');

        expect(childFrameAttached).toBe(true);
        await expect(page.frameLocator('iframe').getByText('Frame content')).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a frame is removed from a page in the context.
 */
test('Browser context onframedetached', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent('<iframe srcdoc="<p>Frame content</p>"></iframe>');

        const childFrame = page.frames().find((frame) => frame.parentFrame() === page.mainFrame());
        expect(childFrame).toBeDefined();

        let childFrameDetached = false;
        context.on('framedetached', (frame) => {
            if (frame === childFrame) {
                childFrameDetached = true;
            }
        });

        await page.locator('iframe').evaluate((iframe) => iframe.remove());
        await expect.poll(() => childFrameDetached).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a frame navigates. This example tracks navigation of a child iframe.
 */
test('Browser context onframeNavigated', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        const frameUrl = 'https://example.com/frame';
        await context.route(frameUrl, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<h1>Frame loaded</h1>',
            }),
        );

        let navigatedFrameUrl = '';
        context.on('framenavigated', (frame) => {
            if (frame.parentFrame() === page.mainFrame()) {
                navigatedFrameUrl = frame.url();
            }
        });

        await page.setContent(`<iframe src="${frameUrl}"></iframe>`);

        await expect.poll(() => navigatedFrameUrl).toBe(frameUrl);
        await expect(page.frameLocator('iframe').getByRole('heading', {name: 'Frame loaded'})).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a new page is created in the context.
 */
test('Browser context onPage', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let pageEventFired = false;
        context.on('page', () => {
            pageEventFired = true;
        });

        await context.newPage();
        await expect.poll(() => pageEventFired).toBe(true);
    } finally {
        await browser.close();
    }
});

test('Browser context onPageclose', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let pageEventclosed = false;
        context.on('pageclose', () => {
            pageEventclosed = true;
        });

        const page = await context.newPage();
        await page.close();
        await expect.poll(() => pageEventclosed).toBe(true);
    } finally {
        await browser.close();
    }
});

test('Browser context onPageload', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let pageEventload = false;
        context.on('pageload', () => {
            pageEventload = true;
        });

        const page = await context.newPage();
        await page.goto('https://google.com');
        await page.reload();
        await expect.poll(() => pageEventload).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Fires when any page in the context issues a request.
 */
test('Browser context onrequest', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const url = 'https://example.com/';
        let observedRequestUrl = '';
        context.on('request', (request) => {
            if (request.url() === url) {
                observedRequestUrl = request.url();
            }
        });
        await context.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<title>Request event</title>',
            }),
        );

        const page = await context.newPage();
        await page.goto(url);

        expect(observedRequestUrl).toBe(url);
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a request fails. This example aborts a routed request to trigger the event.
 */
test('Browser context onrequestfailed', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const url = 'https://example.com/';
        let requestFailed = false;
        context.on('requestfailed', (request) => {
            requestFailed = request.url() === url;
        });
        await context.route(url, (route) => route.abort());

        const page = await context.newPage();
        await expect(page.goto(url)).rejects.toThrow();

        expect(requestFailed).toBe(true);
    } finally {
        await browser.close();
    }
});

test('Browser context onrequestfinished', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const url = 'https://example.com/';
        let requestFinished = false;
        context.on('requestfinished', (request) => {
            if (request.url() === url) {
                requestFinished = true;
            }
        });
        await context.route(url, (route) =>
            route.fulfill({
                contentType: 'text/html',
                body: '<title>Request finished</title>',
            }),
        );

        const page = await context.newPage();
        await page.goto(url);

        expect(requestFinished).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a response's status and headers are received.
 */
test('Browser context onresponse', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        const url = 'https://example.com/';
        let responseStatus = 0;
        context.on('response', (response) => {
            if (response.url() === url) {
                responseStatus = response.status();
            }
        });
        await context.route(url, (route) =>
            route.fulfill({
                status: 200,
                contentType: 'text/html',
                body: '<h1>Response event</h1>',
            }),
        );

        const page = await context.newPage();
        await page.goto(url);

        expect(responseStatus).toBe(200);
        await expect(page.getByRole('heading', {name: 'Response event'})).toBeVisible();
    } finally {
        await browser.close();
    }
});

/**
 * Fires when a service worker is created in the context.
 */
test('Browser context onserviceworker', async () => {
    const server = createServer((request, response) => {
        if (request.url === '/sw.js') {
            response.writeHead(200, {'Content-Type': 'text/javascript'});
            response.end('self.addEventListener("install", event => self.skipWaiting());');
            return;
        }

        response.writeHead(200, {'Content-Type': 'text/html'});
        response.end('<!doctype html><title>Service worker event</title>');
    });
    await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });

    try {
        const address = server.address();
        if (!address || typeof address === 'string') {
            throw new Error('Could not determine the local test server address');
        }

        const browser = await chromium.launch();
        try {
            const context = await browser.newContext();
            const serviceWorkerUrl = `http://127.0.0.1:${address.port}/sw.js`;
            let observedServiceWorkerUrl = '';
            context.on('serviceworker', (worker) => {
                observedServiceWorkerUrl = worker.url();
            });

            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${address.port}/`);
            await page.evaluate(async () => {
                await navigator.serviceWorker.register('/sw.js');
            });

            await expect.poll(() => observedServiceWorkerUrl).toBe(serviceWorkerUrl);
        } finally {
            await browser.close();
        }
    } finally {
        await new Promise<void>((resolve, reject) => {
            server.close((error) => error ? reject(error) : resolve());
        });
    }
});

/**
 * Fires for an unhandled exception in any page in the context.
 */
test('Browser context onweberror', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext();
        let errorMessage = '';
        context.on('weberror', (webError) => {
            errorMessage = webError.error().message;
        });

        const page = await context.newPage();
        await page.setContent(`
            <script>
                setTimeout(() => {
                    throw new Error('Uncaught test error');
                }, 0);
            </script>
        `);

        await expect.poll(() => errorMessage).toBe('Uncaught test error');
    } finally {
        await browser.close();
    }
});
