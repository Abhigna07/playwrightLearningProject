import {chromium, expect, test} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';

/**
 * Verifies that `baseURL` resolves a relative `page.goto()` URL.
 */
test('Browser context options baseUrl', async () => {
const browser = await chromium.launch();
const context = await browser.newContext(
{
    baseURL:'https://playwright.dev/'}
);
const page = await context.newPage();
await page.goto('/docs/intro');
await expect(page).toHaveURL('https://playwright.dev/docs/intro');
await browser.close();
});

/**
 * Verifies that an accepted download completes without a failure.
 */
test('Browser context options acceptDownloads', async () => {
const browser = await chromium.launch();
try {
const context = await browser.newContext({
    baseURL: 'https://the-internet.herokuapp.com',
    acceptDownloads: true,// default true
});
const page = await context.newPage();
await page.goto('/download');

const downloadPromise = page.waitForEvent('download');
await page.getByRole('link', {name:'CON.txt'}).click();
const download = await downloadPromise;

expect(download.suggestedFilename()).toBeTruthy();
expect(await download.failure()).toBeNull();
} finally {
await browser.close();
}
});

/**
 * Verifies that `bypassCSP` allows an inline script blocked by the page's CSP.
 */
test('Browser context options bypassCSP', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            bypassCSP: true,
        });
        const page = await context.newPage();

        await page.setContent(`
            <!doctype html>
            <html>
                <head>
                    <meta http-equiv="Content-Security-Policy" content="script-src 'none'">
                </head>
                <body>
                    <script>document.body.dataset.inlineScript = 'ran';</script>
                </body>
            </html>
        `);

        await expect(page.locator('body')).toHaveAttribute('data-inline-script', 'ran');
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that a client certificate allows access to an mTLS-protected origin.
 * Set the MTLS_* environment variables to run this example.
 */
test('Browser context options clientCertificates', async () => {
    const origin = process.env.MTLS_ORIGIN;
    const certPath = process.env.MTLS_CERT_PATH;
    const keyPath = process.env.MTLS_KEY_PATH;

    if (!origin || !certPath || !keyPath) {
        test.skip(true, 'Set MTLS_ORIGIN, MTLS_CERT_PATH, and MTLS_KEY_PATH to run this test');
        return;
    }

    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            clientCertificates: [{
                origin,
                certPath,
                keyPath,
            }],
        });

        const page = await context.newPage();
        const response = await page.goto(origin);

        expect(response?.ok()).toBeTruthy();
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates the `colorScheme` context option:
 * - `'light'` emulates a light color preference.
 * - `'dark'` emulates a dark color preference.
 * - `'no-preference'` emulates no explicit preference, which matches the light media query.
 * - `null` removes the emulation and uses the browser or system preference.
 *
 * This test selects `'no-preference'` and verifies the light media query.
 */
test('Browser context options colorScheme', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            colorScheme: 'no-preference',
        });
        const page = await context.newPage();

        await page.goto('https://playwright.dev/');
        const prefersLight = await page.evaluate(() =>
            window.matchMedia('(prefers-color-scheme: light)').matches,
        );

        expect(prefersLight).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that `colorScheme: null` leaves the browser's default preference
 * in effect, without assuming whether the host prefers light or dark.
 */
test('Browser context options colorScheme null', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            colorScheme: null,
        });
        const page = await context.newPage();
        const preference = await page.evaluate(() => ({
            light: window.matchMedia('(prefers-color-scheme: light)').matches,
            dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
        }));

        expect(preference.light || preference.dark).toBe(true);
        expect(preference.light && preference.dark).toBe(false);
    } finally {
        await browser.close();
    }
});

/**
 * Emulates a preference for increased contrast and verifies that the page
 * detects it through the `prefers-contrast: more` media query.
 */
test('Browser context options contrast', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            contrast: 'more',
        });
        const page = await context.newPage();
        const isHighContrast = await page.evaluate(() =>
            window.matchMedia('(prefers-contrast: more)').matches,
        );

        expect(isHighContrast).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Emulates no explicit contrast preference and verifies the matching media query.
 */
test('Browser context options contrast no-preference', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            contrast: 'no-preference',
        });
        const page = await context.newPage();
        const prefersNoContrast = await page.evaluate(() =>
            window.matchMedia('(prefers-contrast: no-preference)').matches,
        );

        expect(prefersNoContrast).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that `contrast: null` behaves like leaving the contrast option unset.
 */
test('Browser context options contrast null', async () => {
    const browser = await chromium.launch();
    try {
        const defaultContext = await browser.newContext();
        const nullContext = await browser.newContext({
            contrast: null,
        });
        const defaultPage = await defaultContext.newPage();
        const nullPage = await nullContext.newPage();

        const readContrastPreference = (page: typeof defaultPage) =>
            page.evaluate(() => ({
                noPreference: window.matchMedia('(prefers-contrast: no-preference)').matches,
                more: window.matchMedia('(prefers-contrast: more)').matches,
                less: window.matchMedia('(prefers-contrast: less)').matches,
                custom: window.matchMedia('(prefers-contrast: custom)').matches,
            }));

        expect(await readContrastPreference(nullPage)).toEqual(
            await readContrastPreference(defaultPage),
        );
    } finally {
        await browser.close();
    }
});

test('Browser context options deviceScaleFactor', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            deviceScaleFactor: 2,
        });
        const page = await context.newPage();
        const deviceScaleFactor = await page.evaluate(() => window.devicePixelRatio);
        expect(deviceScaleFactor).toBeGreaterThan(2);
    } finally {
        await browser.close();
    }
});

test('Browser context options extraHTTPHeaders', async () => {
    const browser = await chromium.launch();
    try {   

        const context = await browser.newContext({
            extraHTTPHeaders: {
                'x-playwright-test': 'true',
            }
        });
        const page = await context.newPage();

        await page.route('**/*', async (route) => {
            expect(route.request().headers()['x-playwright-test']).toBe('true');
            await route.fulfill({
                contentType: 'text/html',
                body: '<title>Header test</title>',
            });
        });
        await page.goto('https://example.com/');
    } finally {
        await browser.close();
    }
});

test('Browser context options forcedColors', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            forcedColors: 'active',//  null | "active" | "none" (optional)#
        });
        const page = await context.newPage();
        const prefersNoForcedColors = await page.evaluate(() =>
            window.matchMedia('(forced-colors: active)').matches,
        );

        expect(prefersNoForcedColors).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that `forcedColors: null` behaves like leaving the option unset.
 */
test('Browser context options forcedColors null', async () => {
    const browser = await chromium.launch();
    try {
        const defaultContext = await browser.newContext();
        const nullContext = await browser.newContext({
            forcedColors: null,
        });
        const defaultPage = await defaultContext.newPage();
        const nullPage = await nullContext.newPage();

        const readForcedColors = (page: typeof defaultPage) =>
            page.evaluate(() => ({
                active: window.matchMedia('(forced-colors: active)').matches,
                none: window.matchMedia('(forced-colors: none)').matches,
            }));

        expect(await readForcedColors(nullPage)).toEqual(
            await readForcedColors(defaultPage),
        );
    } finally {
        await browser.close();
    }
});

test('Browser context options geolocation', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            geolocation: {
                latitude: 37.7749,
                longitude: -122.4194,
                accuracy: 100,
            },
            permissions: ['geolocation']
     
        });
        const page = await context.newPage();
        await page.goto('https://my-location.org/');

        await expect(page.locator('#latitude')).toHaveText('37.7749');
        await expect(page.locator('#longitude')).toHaveText('-122.4194');
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that enabling `hasTouch` allows the page to receive touch events.
 */
test('Browser context options hasTouch', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            hasTouch: true, // true/false
        });
        const page = await context.newPage();

        await page.setContent(`
            <button id="touch-target">Tap me</button>
            <output id="touch-result">not touched</output>
            <script>
                document.querySelector('#touch-target').addEventListener('touchstart', () => {
                    document.querySelector('#touch-result').textContent = 'touched';
                });
            </script>
        `);

        const target = page.locator('#touch-target');
        const bounds = await target.boundingBox();
        expect(bounds).not.toBeNull();
        if (!bounds) {
            throw new Error('Touch target has no bounding box');
        }

        await page.touchscreen.tap(
            bounds.x + bounds.width / 2,
            bounds.y + bounds.height / 2,
        );
        await expect(page.locator('#touch-result')).toHaveText('touched');
    } finally {
        await browser.close();
    }
});

test('Browser context options http credentials', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            httpCredentials: {
                username: 'admin',
                password: 'admin',
                //origin: 'https://the-internet.herokuapp.com/basic_auth', // optional
                //send: "unauthorized" | "always" (optional), Defaults to 'unauthorized'.
            },
        });
        const page = await context.newPage();
        const response = await page.goto('https://the-internet.herokuapp.com/basic_auth');
        await expect(response).not.toBeNull();
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that `ignoreHTTPSErrors` allows navigation to a site with an expired
 * TLS certificate. Use this option only when a test specifically requires it.
 */
test('Browser context options ignoreHTTPSErrors', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            ignoreHTTPSErrors: true, // true/false
        });
        const page = await context.newPage();
        const response = await page.goto('https://expired.badssl.com/');

        expect(response?.ok()).toBe(true);
        await expect(page).toHaveTitle(/expired\.badssl\.com/i);
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that mobile emulation honors the page's viewport meta tag.
 */
test('Browser context options isMobile', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            isMobile: true,
            viewport: { width: 390, height: 844 },
        });
        const page = await context.newPage();
        await page.setContent(`
            <meta name="viewport" content="width=500">
            <p>Mobile viewport test</p>
        `);

        const layoutViewportWidth = await page.evaluate(() =>
            window.innerWidth,
        );
        expect(layoutViewportWidth).toBe(500);
    } finally {
        await browser.close();
    }
});

test('Browser context options javaScriptEnabled', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            javaScriptEnabled: false,
        });
        const page = await context.newPage();
        await page.setContent(`
            <div id="result">Script did not run</div>
            <script>
                document.querySelector('#result').textContent = 'Script ran';
            </script>
        `);

        await expect(page.locator('#result')).toHaveText('Script did not run');
    } finally {
        await browser.close();
    }
});

test('Browser context options locale', async () => {
    const browser = await chromium.launch();    
    try {
        const context = await browser.newContext({
            locale: 'fr-FR',
        });
        const page = await context.newPage();
        const response = await page.goto('https://httpbin.org/headers');

        if (!response) {
            throw new Error('HTTPBin navigation returned no response');
        }

        expect(response.ok()).toBe(true);
        const { headers } = await response.json();
        expect(headers['Accept-Language']).toContain('fr-FR');
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that context locators count and select only visible elements.
 */
test('Browser context options locateOnlyVisible', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            locateOnlyVisible: true,
        });
        const page = await context.newPage();
        await page.setContent(`
            <div hidden>Hidden content</div>
            <div>Visible one</div>
            <div>Visible two</div>
        `);

        const divs = page.locator('div');
        await expect(divs).toHaveCount(2);
        await expect(divs.first()).toHaveText('Visible one');
        await expect(divs.last()).toHaveText('Visible two');
    } finally {
        await browser.close();
    }
});

test('Browser context options offline', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            offline: true,
        });
        const page = await context.newPage();
        await expect(page.goto('https://example.com/'))
            .rejects.toThrow('ERR_INTERNET_DISCONNECTED');
    } finally {
        await browser.close();
    }
});

test('Browser context options permissions', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            permissions: ['geolocation'],
        });
        const page = await context.newPage();
        await page.goto('https://my-location.org/');
        const geolocationPermission = await page.evaluate(async () =>
            (await navigator.permissions.query({ name: 'geolocation' })).state,
        );

        expect(geolocationPermission).toBe('granted');
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates a running proxy server with optional bypass and authentication.
 * Set PROXY_SERVER to run; the other PROXY_* variables are optional.
 */
test('Browser context options proxy', async () => {
    const server = process.env.PROXY_SERVER;
    if (!server) {
        test.skip(true, 'Set PROXY_SERVER to the address of a running proxy');
        return;
    }

    const proxy = {
        server,
        ...(process.env.PROXY_BYPASS ? { bypass: process.env.PROXY_BYPASS } : {}),
        ...(process.env.PROXY_USERNAME ? { username: process.env.PROXY_USERNAME } : {}),
        ...(process.env.PROXY_PASSWORD ? { password: process.env.PROXY_PASSWORD } : {}),
    };

    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            proxy,
        });
        const page = await context.newPage();
        const response = await page.goto('https://example.com/');

        expect(response?.ok()).toBe(true);
    } finally {
        await browser.close();
    }
});

/**
 * Demonstrates HAR path, content policy, recording mode, and URL filtering.
 * The deprecated `omitContent` option is replaced by the `content` policy.
 */
test('Browser context options recordHar', async ({}, testInfo) => {
    const harPath = testInfo.outputPath('example.har');
    const browser = await chromium.launch();
    const context = await browser.newContext({
        recordHar: {
            /** Output HAR file path; Playwright writes it when the context closes. */
            path: harPath,
            /** Store response content inline; alternatives are 'omit' and 'attach'. */
            content: 'embed',
            /** Record full HAR details; 'minimal' keeps only data needed for replay. */
            mode: 'full',
            /** Record only requests whose URLs match this regular expression. */
            urlFilter: /https:\/\/example\.com\//,
        },
    });

    try {
        const page = await context.newPage();
        await page.goto('https://example.com/');
    } finally {
        await context.close();
        await browser.close();
    }

    const har = JSON.parse(await readFile(harPath, 'utf8'));
    expect(
        har.log.entries.some((entry: {request: {url: string}}) =>
            entry.request.url === 'https://example.com/',
        ),
    ).toBe(true);
});

/**
 * Demonstrates video directory, dimensions, frame rate, and action annotations.
 * The deprecated `fontSize` option is replaced by `showActions.style.title`.
 */
test('Browser context options recordVideo', async ({}, testInfo) => {
    const videoDir = testInfo.outputPath('videos');
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            recordVideo: {
                dir: videoDir,
                size: { width: 640, height: 480 },
                fps: 25,
                showActions: {
                    duration: 500,
                    position: 'top-right',
                    cursor: 'pointer',
                    style: {
                        point: 'background-color: red;',
                        highlight: 'outline: 2px solid red;',
                        title: 'font-size: 18px; color: white; background: black;',
                    },
                },
            },
        });
        const page = await context.newPage();
        const video = page.video();

        await page.setContent('<button>Click me</button>');
        await page.getByRole('button', { name: 'Click me' }).click();
        await context.close();

        const savedVideoPath = await video?.path();
        expect(savedVideoPath).toBeTruthy();
    } finally {
        await browser.close();
    }
});

test('Browser context options reducedMotion', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            reducedMotion: 'reduce',
        });
        const page = await context.newPage();
        const prefersReducedMotion = await page.evaluate(() =>
            window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        );
        expect(prefersReducedMotion).toBe(true);    
    } finally {
        await browser.close();
    }
});

test('Browser context options reducedMotion no-preference', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            reducedMotion: 'no-preference',
        });
        const page = await context.newPage();
        const prefersNoPreference = await page.evaluate(() =>
            window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
        );

        expect(prefersNoPreference).toBe(true);
    } finally {
        await browser.close();
    }
});

test('Browser context options reducedMotion null', async () => {
    const browser = await chromium.launch();
    try {
        const defaultContext = await browser.newContext();
        const nullContext = await browser.newContext({
            reducedMotion: null,
        });
        const defaultPage = await defaultContext.newPage();
        const nullPage = await nullContext.newPage();

        const readPreference = (page: typeof defaultPage) =>
            page.evaluate(() => ({
                reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
                noPreference: window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
            }));

        expect(await readPreference(nullPage)).toEqual(
            await readPreference(defaultPage),
        );
    } finally {
        await browser.close();
    }
});

test('Browser context options screen', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            screen: { width: 1280, height: 720 },
        });
        const page = await context.newPage();
        const screenDimensions = await page.evaluate(() => ({
            width: window.screen.width,
            height: window.screen.height,
        }));
        expect(screenDimensions).toEqual({ width: 1280, height: 720 });
    } finally {
        await browser.close();
    }
});

test('Browser context options serviceWorkers allow and block', async () => {
    const server = createServer((request, response) => {
        if (request.url === '/sw.js') {
            response.writeHead(200, { 'Content-Type': 'text/javascript' });
            response.end('self.addEventListener("install", event => self.skipWaiting());');
            return;
        }

        response.writeHead(200, { 'Content-Type': 'text/html' });
        response.end(`
            <body data-service-worker="pending">
                <script>
                    navigator.serviceWorker.register('/sw.js')
                        .then(() => document.body.dataset.serviceWorker = 'registered')
                        .catch(() => document.body.dataset.serviceWorker = 'blocked');
                </script>
            </body>
        `);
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
            for (const [serviceWorkers, expectedState] of [
                ['allow', 'registered'],
                ['block', 'blocked'],
            ] as const) {
                const context = await browser.newContext({ serviceWorkers });
                try {
                    const page = await context.newPage();
                    await page.goto(`http://127.0.0.1:${address.port}/`);
                    await expect(page.locator('body')).toHaveAttribute(
                        'data-service-worker',
                        expectedState,
                    );
                } finally {
                    await context.close();
                }
            }
        } finally {
            await browser.close();
        }
    } finally {
        await new Promise<void>((resolve, reject) => {
            server.close((error) => error ? reject(error) : resolve());
        });
    }
});

test('Browser context options storageState', async ({}, testInfo) => {
    const browser = await chromium.launch();
    try {
        const storageStatePath = testInfo.outputPath('storage-state.json');
        const loginContext = await browser.newContext();
        try {
            const loginPage = await loginContext.newPage();
            await loginPage.goto('https://the-internet.herokuapp.com/login');
            await loginPage.getByLabel('Username').fill('tomsmith');
            await loginPage.getByLabel('Password').fill('SuperSecretPassword!');
            await loginPage.getByRole('button', { name: 'Login' }).click();
            await expect(loginPage).toHaveURL(/\/secure/);

            await loginContext.storageState({ path: storageStatePath });
        } finally {
            await loginContext.close();
        }

        const authenticatedContext = await browser.newContext({
            storageState: storageStatePath,
        });
        try {
            const page = await authenticatedContext.newPage();
            await page.goto('https://the-internet.herokuapp.com/secure');
            await expect(
                page.getByRole('heading', { name: 'Secure Area', exact: true }),
            ).toBeVisible();
        } finally {
            await authenticatedContext.close();
        }
    } finally {
        await browser.close();
    }
});

/**
 * Verifies that selector-based Page methods use the first match when strict
 * selectors are disabled. Locator APIs remain strict regardless of this option.
 */
test('Browser context options strictSelectors', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            strictSelectors: false,
        });
        const page = await context.newPage();
        await page.setContent(`
            <button onclick="document.querySelector('#result').textContent = 'First clicked'">
                Duplicate
            </button>
            <button onclick="document.querySelector('#result').textContent = 'Second clicked'">
                Duplicate
            </button>
            <p id="result">Not clicked</p>
        `);

        await page.click('button');
        await expect(page.locator('#result')).toHaveText('First clicked');
    } finally {
        await browser.close();
    }
});

test('Browser context options timezoneId', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            timezoneId: 'America/Los_Angeles',
        });
        const page = await context.newPage();
        const timezone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
        expect(timezone).toBe('America/Los_Angeles');
    } finally {
        await browser.close();
    }   

});

test('Browser context options userAgent', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            userAgent: 'PlaywrightTestAgent/1.0',
        });
        const page = await context.newPage();
        const userAgent = await page.evaluate(() => navigator.userAgent);
        expect(userAgent).toContain('PlaywrightTestAgent/1.0');
    } finally {
        await browser.close();
    }

});

test('Browser context options viewport', async () => {
    const browser = await chromium.launch();
    try {
        const context = await browser.newContext({
            viewport: { width: 800, height: 600 },
        });
        const page = await context.newPage();
        const viewportSize = await page.evaluate(() => ({
            width: window.innerWidth,
            height: window.innerHeight
        }));
        expect(viewportSize).toEqual({ width: 800, height: 600 });
    } finally {
        await browser.close();
    }
});
