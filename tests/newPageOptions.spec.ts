import {chromium, expect, test} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';

test('browser.newPage acceptDownloads', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({acceptDownloads: true});
        await page.goto('https://the-internet.herokuapp.com/download');

        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('link', {name: 'CON.txt', exact: true}).first().click();
        const download = await downloadPromise;

        expect(await download.failure()).toBeNull();
    } finally {
        await browser.close();
    }
});

test('browser.newPage baseURL', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({baseURL: 'https://playwright.dev/'});
        await page.goto('/docs/intro');
        await expect(page).toHaveURL('https://playwright.dev/docs/intro');
    } finally {
        await browser.close();
    }
});

test('browser.newPage bypassCSP', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({bypassCSP: true});
        await page.setContent(`
            <head>
                <meta http-equiv="Content-Security-Policy" content="script-src 'none'">
            </head>
            <body><script>document.body.dataset.script = 'ran';</script></body>
        `);
        await expect(page.locator('body')).toHaveAttribute('data-script', 'ran');
    } finally {
        await browser.close();
    }
});

test('browser.newPage clientCertificates', async () => {
    const origin = process.env.MTLS_ORIGIN;
    const certPath = process.env.MTLS_CERT_PATH;
    const keyPath = process.env.MTLS_KEY_PATH;
    if (!origin || !certPath || !keyPath) {
        test.skip(true, 'Set MTLS_ORIGIN, MTLS_CERT_PATH, and MTLS_KEY_PATH to run this test');
        return;
    }

    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            clientCertificates: [{origin, certPath, keyPath}],
        });
        const response = await page.goto(origin);
        expect(response?.ok()).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage colorScheme', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({colorScheme: 'dark'});
        const prefersDark = await page.evaluate(() =>
            window.matchMedia('(prefers-color-scheme: dark)').matches,
        );
        expect(prefersDark).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage contrast', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({contrast: 'more'});
        const prefersMoreContrast = await page.evaluate(() =>
            window.matchMedia('(prefers-contrast: more)').matches,
        );
        expect(prefersMoreContrast).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage deviceScaleFactor', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            deviceScaleFactor: 2,
            viewport: {width: 800, height: 600},
        });
        expect(await page.evaluate(() => window.devicePixelRatio)).toBe(2);
    } finally {
        await browser.close();
    }
});

test('browser.newPage extraHTTPHeaders', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            extraHTTPHeaders: {'x-playwright-test': 'true'},
        });
        let receivedHeader: string | undefined;
        await page.route('**/*', async (route) => {
            receivedHeader = route.request().headers()['x-playwright-test'];
            await route.fulfill({contentType: 'text/html', body: '<title>Header test</title>'});
        });
        await page.goto('https://example.com/');
        expect(receivedHeader).toBe('true');
    } finally {
        await browser.close();
    }
});

test('browser.newPage forcedColors', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({forcedColors: 'active'});
        const forcedColorsActive = await page.evaluate(() =>
            window.matchMedia('(forced-colors: active)').matches,
        );
        expect(forcedColorsActive).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage geolocation', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            geolocation: {latitude: 37.7749, longitude: -122.4194, accuracy: 100},
            permissions: ['geolocation'],
        });
        await page.goto('https://my-location.org/');
        await expect(page.locator('#latitude')).toHaveText('37.7749');
        await expect(page.locator('#longitude')).toHaveText('-122.4194');
    } finally {
        await browser.close();
    }
});

test('browser.newPage hasTouch', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({hasTouch: true});
        await page.setContent(`
            <button id="target">Tap me</button>
            <output id="result">not touched</output>
            <script>
                document.querySelector('#target').addEventListener('touchstart', () => {
                    document.querySelector('#result').textContent = 'touched';
                });
            </script>
        `);
        const bounds = await page.locator('#target').boundingBox();
        expect(bounds).not.toBeNull();
        if (!bounds) throw new Error('Touch target has no bounding box');
        await page.touchscreen.tap(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
        await expect(page.locator('#result')).toHaveText('touched');
    } finally {
        await browser.close();
    }
});

test('browser.newPage httpCredentials', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            httpCredentials: {username: 'user', password: 'pass'},
        });
        const response = await page.goto('https://httpbin.org/basic-auth/user/pass');
        expect(response?.ok()).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage ignoreHTTPSErrors', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ignoreHTTPSErrors: true});
        const response = await page.goto('https://expired.badssl.com/');
        expect(response?.ok()).toBe(true);
        await expect(page).toHaveTitle(/expired\.badssl\.com/i);
    } finally {
        await browser.close();
    }
});

test('browser.newPage isMobile', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            isMobile: true,
            viewport: {width: 390, height: 844},
        });
        await page.setContent('<meta name="viewport" content="width=500">');
        expect(await page.evaluate(() => window.innerWidth)).toBe(500);
    } finally {
        await browser.close();
    }
});

test('browser.newPage javaScriptEnabled', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({javaScriptEnabled: true});
        await page.setContent(`
            <div id="result">Script did not run</div>
            <script>document.querySelector('#result').textContent = 'Script ran';</script>
        `);
        await expect(page.locator('#result')).toHaveText('Script did not run');
    } finally {
        await browser.close();
    }
});

test('browser.newPage locale', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({locale: 'fr-FR'});
        const response = await page.goto('https://httpbin.org/headers');
        if (!response) throw new Error('HTTPBin navigation returned no response');
        const {headers} = await response.json();
        expect(headers['Accept-Language']).toContain('fr-FR');
    } finally {
        await browser.close();
    }
});

test('browser.newPage locateOnlyVisible', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({locateOnlyVisible: true});
        await page.setContent(`
            <div hidden>Hidden</div>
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

test('browser.newPage logger (deprecated)', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            logger: {isEnabled: () => false, log: () => {}},
        });
        await page.setContent('<p>Logger option accepted</p>');
        await expect(page.locator('p')).toHaveText('Logger option accepted');
    } finally {
        await browser.close();
    }
});

test('browser.newPage offline', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({offline: true});
        await expect(page.goto('https://example.com/'))
            .rejects.toThrow('ERR_INTERNET_DISCONNECTED');
    } finally {
        await browser.close();
    }
});

test('browser.newPage permissions', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({permissions: ['geolocation']});
        await page.goto('https://my-location.org/');
        const permission = await page.evaluate(async () =>
            (await navigator.permissions.query({name: 'geolocation'})).state,
        );
        expect(permission).toBe('granted');
    } finally {
        await browser.close();
    }
});

test('browser.newPage proxy', async () => {
    const server = process.env.PROXY_SERVER;
    if (!server) {
        test.skip(true, 'Set PROXY_SERVER to the address of a running proxy');
        return;
    }

    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            proxy: {
                server,
                ...(process.env.PROXY_BYPASS ? {bypass: process.env.PROXY_BYPASS} : {}),
                ...(process.env.PROXY_USERNAME ? {username: process.env.PROXY_USERNAME} : {}),
                ...(process.env.PROXY_PASSWORD ? {password: process.env.PROXY_PASSWORD} : {}),
            },
        });
        const response = await page.goto('https://example.com/');
        expect(response?.ok()).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage recordHar', async ({}, testInfo) => {
    const harPath = testInfo.outputPath('new-page.har');
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            recordHar: {
                path: harPath,
                content: 'embed',
                mode: 'full',
                urlFilter: /https:\/\/example\.com\//,
            },
        });
        await page.goto('https://example.com/');
        await page.close();

        const har = JSON.parse(await readFile(harPath, 'utf8'));
        expect(har.log.entries.some((entry: {request: {url: string}}) =>
            entry.request.url === 'https://example.com/',
        )).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage recordVideo', async ({}, testInfo) => {
    const videoDir = testInfo.outputPath('new-page-videos');
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            recordVideo: {
                dir: videoDir,
                size: {width: 640, height: 480},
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
        const video = page.video();
        await page.setContent('<button>Click me</button>');
        await page.getByRole('button', {name: 'Click me'}).click();
        await page.close();
        expect(await video?.path()).toBeTruthy();
    } finally {
        await browser.close();
    }
});

test('browser.newPage reducedMotion', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({reducedMotion: 'reduce'});
        const prefersReducedMotion = await page.evaluate(() =>
            window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        );
        expect(prefersReducedMotion).toBe(true);
    } finally {
        await browser.close();
    }
});

test('browser.newPage screen', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            screen: {width: 1280, height: 720},
            viewport: {width: 1280, height: 720},
        });
        const dimensions = await page.evaluate(() => ({
            width: window.screen.width,
            height: window.screen.height,
        }));
        expect(dimensions).toEqual({width: 1280, height: 720});
    } finally {
        await browser.close();
    }
});

test('browser.newPage serviceWorkers', async () => {
    const server = createServer((request, response) => {
        if (request.url === '/sw.js') {
            response.writeHead(200, {'Content-Type': 'text/javascript'});
            response.end('self.addEventListener("install", event => self.skipWaiting());');
            return;
        }

        response.writeHead(200, {'Content-Type': 'text/html'});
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
                const page = await browser.newPage({serviceWorkers});
                try {
                    await page.goto(`http://127.0.0.1:${address.port}/`);
                    await expect(page.locator('body')).toHaveAttribute(
                        'data-service-worker',
                        expectedState,
                    );
                } finally {
                    await page.close();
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

test('browser.newPage storageState', async ({}, testInfo) => {
    const storageStatePath = testInfo.outputPath('new-page-storage-state.json');
    const browser = await chromium.launch();
    try {
        const loginContext = await browser.newContext();
        try {
            const loginPage = await loginContext.newPage();
            await loginPage.goto('https://the-internet.herokuapp.com/login');
            await loginPage.getByLabel('Username').fill('tomsmith');
            await loginPage.getByLabel('Password').fill('SuperSecretPassword!');
            await loginPage.getByRole('button', {name: 'Login'}).click();
            await expect(loginPage).toHaveURL(/\/secure/);
            await loginContext.storageState({path: storageStatePath});
        } finally {
            await loginContext.close();
        }

        const page = await browser.newPage({storageState: storageStatePath});
        await page.goto('https://the-internet.herokuapp.com/secure');
        await expect(page.getByRole('heading', {name: 'Secure Area', exact: true})).toBeVisible();
    } finally {
        await browser.close();
    }
});

test('browser.newPage strictSelectors', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({strictSelectors: false});
        await page.setContent(`
            <button onclick="document.querySelector('#result').textContent = 'First clicked'">Duplicate</button>
            <button onclick="document.querySelector('#result').textContent = 'Second clicked'">Duplicate</button>
            <p id="result">Not clicked</p>
        `);
        await page.click('button');
        await expect(page.locator('#result')).toHaveText('First clicked');
    } finally {
        await browser.close();
    }
});

test('browser.newPage timezoneId', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({timezoneId: 'America/New_York'});
        const timezone = await page.evaluate(() =>
            Intl.DateTimeFormat().resolvedOptions().timeZone,
        );
        expect(timezone).toBe('America/New_York');
    } finally {
        await browser.close();
    }
});

test('browser.newPage userAgent', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({userAgent: 'Playwright-NewPage-Example'});
        expect(await page.evaluate(() => navigator.userAgent)).toBe('Playwright-NewPage-Example');
    } finally {
        await browser.close();
    }
});

test('browser.newPage viewport', async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({viewport: {width: 1024, height: 768}});
        const viewport = await page.evaluate(() => ({
            width: window.innerWidth,
            height: window.innerHeight,
        }));
        expect(viewport).toEqual({width: 1024, height: 768});
    } finally {
        await browser.close();
    }
});
