import { chromium, firefox, webkit, test, expect } from '@playwright/test';

test('testChrome', async () => {
  const browser = await chromium.launch();
  console.log('Browser type:', browser.browserType().name());
  console.log('is browser connected:', browser.isConnected());
  console.log('browser version is:', browser.version());
  const context1 = await browser.newContext();
  const context2 = await browser.newContext();
  const page = await context1.newPage();
  console.log('Count of contexts:', browser.contexts().length);
  await page.goto('https://www.google.com/');
  await browser.close();
  console.log('is browser connected:', browser.isConnected());
});

test('testFireFox', async () => {
const browser = await firefox.launch();
console.log('Browser type:', browser.browserType().name());
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://playwright.dev/');
  await browser.close();
});

test('testWebKit', async () => {
  const browser = await webkit.launch();
  console.log('Browser type:', browser.browserType().name());
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://playwright.dev/');
  await browser.close();
});

/**
 * Verifies that a Chromium browser can be exposed through a WebSocket endpoint.
 *
 * The browser is bound to the loopback address on an available port. A second
 * browser connection then connects to that endpoint and verifies the browser
 * server can create and control a page.
 */
test('Binding', async () => {
  const browser = await chromium.launch();

  try {
    const browserBind = await browser.bind('PlayWright Browser', {host: '127.0.0.1', port: 0});
    console.log(`Browser WebSocket endpoint: ${browserBind.endpoint}`);

    const connectedBrowser = await chromium.connect(browserBind.endpoint);

    try {
      const context = await connectedBrowser.newContext();
      const page = await context.newPage();

      await page.goto('https://playwright.dev/');
      await expect(page).toHaveTitle(/Playwright/);
    } finally {
      await connectedBrowser.close();
    }
  } finally {
    await browser.close();
  }
});

/**
 * Demonstrates connecting to a Chromium browser server over WebSockets.
 * Named-pipe endpoints are not exposed by the public Playwright TypeScript API.
 */
test('Connect to browser over WebSocket', async () => {
  const browser = await chromium.launch();


  try {
    const browserBind = await browser.bind('PlayWright Browser')
    console.log(`Browser WebSocket endpoint: ${browserBind.endpoint}`);

    const connectedBrowser = await chromium.connect(browserBind.endpoint);

    try {
      const context = await connectedBrowser.newContext();
      const page = await context.newPage();

      await page.goto('https://playwright.dev/');
      await expect(page).toHaveTitle(/Playwright/);
    } finally {
      await connectedBrowser.close();
    }

    await browser.unbind();
  } finally {
    await browser.close();
  }
});

/**
 * Demonstrates how to use a Chromium browser-level CDP session.
 *
 * newBrowserCDPSession() creates a CDP session attached to the browser
 * process. It can send browser-level protocol commands and is useful for
 * operations that are not exposed through the Playwright API.
 */
test('Create browser CDP session', async () => {
  const browser = await chromium.launch();
  const cdpSession = await browser.newBrowserCDPSession();

  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');

    const version = await cdpSession.send('Browser.getVersion');
    console.log('Browser CDP version:', version);

    expect(version.product).toContain('Chrome');

    await context.close();
  } finally {
    await cdpSession.detach();
    await browser.close();
  }
});

/**
 * Demonstrates Browser.removeAllListeners().
 *
 * The method removes all registered listeners for the specified event.
 * Calling it without an event name removes all browser event listeners.
 */

test('Remove all browser listeners', async () => {
  const browser = await chromium.launch();

  try {
    browser.on('disconnected', () => console.log('Disconnected'));
    browser.removeAllListeners('disconnected',{behavior: 'wait'});
/* "default"	Doesn't wait for current listener calls. Errors thrown may become unhandled.
"wait"	Waits for currently running listener calls to finish.
"ignoreErrors"	Doesn't wait for existing listener calls; errors from listener calls after removal are silently caught.*/

  } finally {
    await browser.close();
  }
});

test('Browser tracing', async () => {
  const browser = await chromium.launch();

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    await browser.startTracing(page, {
      // Chromium trace categories. Add categories to collect extra browser internals.
      categories: [
        'disabled-by-default-devtools.timeline',
        'disabled-by-default-v8.cpu_profiler',
      ],

      // Capture screenshots while tracing.
      screenshots: true,

      // Save the trace to this file.
      path: 'test-results/browser-trace.json',
    });

    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);

    const trace = await browser.stopTracing();
    expect(trace.length).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
});

test('Browser disconnected event', async () => {
  const browser = await chromium.launch();
  let disconnected = false;

  browser.on('disconnected', () => {
    disconnected = true;
  });

  await browser.close();

  expect(disconnected).toBe(true);
});

test('Context event', async () => {
  const browser = await chromium.launch();
    browser.on('context', () => { console.log('New context created'); });
    const context = await browser.newContext();
    const page = await context.newPage();
  });



