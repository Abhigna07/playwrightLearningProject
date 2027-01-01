The PageAssertions class provides assertion methods that can be used to make assertions about the Page state in the tests.

```typescript
import { test, expect } from '@playwright/test';

test('navigates to login', async ({ page }) => {
  // ...
  await page.getByText('Sign in').click();
  await expect(page).toHaveURL(/.*\/login/);
});
```

**Methods**

**toHaveScreenshot(name)**

This function will wait until two consecutive page screenshots yield the same result, and then compare the last screenshot with the expectation.

**Usage**

```typescript
await expect(page).toHaveScreenshot('image.png');

// Store the snapshot in the WebP format.
await expect(page).toHaveScreenshot('image.webp');
```

Note that screenshot assertions only work with Playwright test runner.

**Arguments**

- **name** `string | Array<string>`
  - Snapshot name for the screenshot.
  - Must end with `.png` or `.webp`.
  - Captures screenshots in the corresponding lossless format.

- **options** `Object` (optional)

- **animations** `"disabled" | "allow"` (optional)
  - When set to `"disabled"`, stops CSS animations, CSS transitions, and Web Animations.
  - Finite animations are fast-forwarded to completion and fire the `transitionend` event.
  - Infinite animations are canceled to their initial state and then played over in the screenshot.
  - Defaults to `"disabled"`.

- **caret** `"hide" | "initial"` (optional)
  - `"hide"` hides the text caret in the screenshot.
  - `"initial"` keeps the text caret behavior unchanged.
  - Defaults to `"hide"`.

- **clip** `Object` (optional)
  - Defines the area of the resulting image to capture.
  - `x`: x-coordinate of the top-left corner.
  - `y`: y-coordinate of the top-left corner.
  - `width`: width of the clipping area.
  - `height`: height of the clipping area.

- **fullPage** `boolean` (optional)
  - When `true`, captures the full scrollable page instead of only the visible viewport.
  - Defaults to `false`.

- **mask** `Array<Locator>` (optional)
  - Specifies locators that should be masked in the screenshot.
  - Masked elements are covered by a pink box (`#FF00FF`) that hides their bounding box.
  - A custom mask color can be set with `maskColor`.
  - Masking also applies to invisible elements.

- **maskColor** `string` (optional) - Added in: v1.35
  - Sets the overlay color for masked elements in CSS color format.
  - Defaults to pink (`#FF00FF`).

- **maxDiffPixelRatio** `number` (optional)
  - Sets the acceptable ratio of differing pixels to total pixels.
  - Accepts a value between `0` and `1`.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **maxDiffPixels** `number` (optional)
  - Sets the acceptable number of differing pixels.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **omitBackground** `boolean` (optional)
  - Hides the default white background and allows a transparent screenshot.
  - Not applicable to JPEG images.
  - Defaults to `false`.

- **scale** `"css" | "device"` (optional)
  - `"css"` uses one screenshot pixel per CSS pixel, keeping screenshots smaller on high-DPI devices.
  - `"device"` uses one screenshot pixel per device pixel, making screenshots larger on high-DPI devices.
  - Defaults to `"css"`.

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before assertion starts fails without retrying.

- **stylePath** `string | Array<string>` (optional) - Added in: v1.41
  - Provides one or more stylesheet files to apply while capturing the screenshot.
  - Can hide dynamic elements, hide elements, or change their properties for repeatable screenshots.
  - Stylesheets pierce Shadow DOM and apply to inner frames.

- **threshold** `number` (optional)
  - Sets the acceptable perceived color difference in the YIQ color space.
  - Accepts a value from `0` (strict) to `1` (lax).
  - Defaults to the value configured by `TestConfig.expect`, usually `0.2`.

- **timeout** `number` (optional)
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveScreenshot(options)**

This function will wait until two consecutive page screenshots yield the same result, and then compare the last screenshot with the expectation.

The snapshot is stored in the PNG format. To store it in the WebP format instead, pass a snapshot name with the .webp extension.

**Usage**

```typescript
await expect(page).toHaveScreenshot();
```

Note that screenshot assertions only work with Playwright test runner.

**Arguments**

- **name** `string | Array<string>`
  - Snapshot name for the screenshot.
  - Must end with `.png` or `.webp`.
  - Captures screenshots in the corresponding lossless format.

- **options** `Object` (optional)

- **animations** `"disabled" | "allow"` (optional)
  - When set to `"disabled"`, stops CSS animations, CSS transitions, and Web Animations.
  - Finite animations are fast-forwarded to completion and fire the `transitionend` event.
  - Infinite animations are canceled to their initial state and then played over in the screenshot.
  - Defaults to `"disabled"`.

- **caret** `"hide" | "initial"` (optional)
  - `"hide"` hides the text caret in the screenshot.
  - `"initial"` keeps the text caret behavior unchanged.
  - Defaults to `"hide"`.

- **clip** `Object` (optional)
  - Defines the area of the resulting image to capture.
  - `x`: x-coordinate of the top-left corner.
  - `y`: y-coordinate of the top-left corner.
  - `width`: width of the clipping area.
  - `height`: height of the clipping area.

- **fullPage** `boolean` (optional)
  - When `true`, captures the full scrollable page instead of only the visible viewport.
  - Defaults to `false`.

- **mask** `Array<Locator>` (optional)
  - Specifies locators that should be masked in the screenshot.
  - Masked elements are covered by a pink box (`#FF00FF`) that hides their bounding box.
  - A custom mask color can be set with `maskColor`.
  - Masking also applies to invisible elements.

- **maskColor** `string` (optional) - Added in: v1.35
  - Sets the overlay color for masked elements in CSS color format.
  - Defaults to pink (`#FF00FF`).

- **maxDiffPixelRatio** `number` (optional)
  - Sets the acceptable ratio of differing pixels to total pixels.
  - Accepts a value between `0` and `1`.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **maxDiffPixels** `number` (optional)
  - Sets the acceptable number of differing pixels.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **omitBackground** `boolean` (optional)
  - Hides the default white background and allows a transparent screenshot.
  - Not applicable to JPEG images.
  - Defaults to `false`.

- **scale** `"css" | "device"` (optional)
  - `"css"` uses one screenshot pixel per CSS pixel, keeping screenshots smaller on high-DPI devices.
  - `"device"` uses one screenshot pixel per device pixel, making screenshots larger on high-DPI devices.
  - Defaults to `"css"`.

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before assertion starts fails without retrying.

- **stylePath** `string | Array<string>` (optional) - Added in: v1.41
  - Provides one or more stylesheet files to apply while capturing the screenshot.
  - Can hide dynamic elements, hide elements, or change their properties for repeatable screenshots.
  - Stylesheets pierce Shadow DOM and apply to inner frames.

- **threshold** `number` (optional)
  - Sets the acceptable perceived color difference in the YIQ color space.
  - Accepts a value from `0` (strict) to `1` (lax).
  - Defaults to the value configured by `TestConfig.expect`, usually `0.2`.

- **timeout** `number` (optional)
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveTitle**

Ensures the page has the given title.

**Usage**

```typescript
await expect(page).toHaveTitle(/.*checkout/);
```
**Arguments**

- **titleOrRegExp** `string | RegExp` - Added in: v1.18
  - Expected page title.
  - Accepts an exact string or a regular expression.

- **options** `Object` (optional)

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before the assertion starts fails without retrying.

- **timeout** `number` (optional) - Added in: v1.18
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveURL**

Ensures the page is navigated to the given URL.

**Usage**

```typescript
// Check for the page URL to be 'https://playwright.dev/docs/intro' (including query string)
await expect(page).toHaveURL('https://playwright.dev/docs/intro');

// Check for the page URL to contain 'doc', followed by an optional 's', followed by '/'
await expect(page).toHaveURL(/docs?\//);

// Check for the page URL to match the URL pattern
await expect(page).toHaveURL(new URLPattern({ pathname: '/docs/*' }));

// Check for the predicate to be satisfied
// For example: verify query strings
//https://example.com/products?search=laptop&options=available&id=5
await expect(page).toHaveURL(url => {
  const params = url.searchParams;
  return params.has('search') && params.has('options') && params.get('id') === '5';
});
```

**Arguments**

- **url** `string | RegExp | URLPattern | function(URL): boolean` - Added in: v1.18
  - Expected URL represented by a string, regular expression, `URLPattern`, or URL predicate.
  - When a `baseURL` is provided in the context options and `url` is a string, Playwright merges both values using the `URL` constructor.
  - The merged URL is compared against the current browser URL.

- **options** `Object` (optional)

- **ignoreCase** `boolean` (optional) - Added in: v1.44
  - Performs a case-insensitive URL match.
  - This option takes precedence over case-sensitivity settings specified in a regular expression.
  - The flag is ignored when a URL predicate function is provided.

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before the assertion starts fails without retrying.

- **timeout** `number` (optional) - Added in: v1.18
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toMatchAriaSnapshot(expected)**

Asserts that the page body matches the given accessibility snapshot.

**Usage**

```typescript
await page.goto('https://demo.playwright.dev/todomvc/');
await expect(page).toMatchAriaSnapshot(`
  - heading "todos"
  - textbox "What needs to be done?"
`);
```

**Arguments**

- **expected** `string`
  - Expected ARIA snapshot string.
  - Contains the accessible roles and names that should appear on the page.

- **options** `Object` (optional)

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before the assertion starts fails without retrying.

- **timeout** `number` (optional)
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toMatchAriaSnapshot(options)**

Asserts that the page body matches the given accessibility snapshot.

Snapshot is stored in a separate .aria.yml file in a location configured by expect.toMatchAriaSnapshot.pathTemplate and/or snapshotPathTemplate properties in the configuration file.

**Usage**

```typescript
await expect(page).toMatchAriaSnapshot();
await expect(page).toMatchAriaSnapshot({ name: 'home.aria.yml' });
```

**Arguments**

- **options** `Object` (optional)

- **name** `string` (optional)
  - Name of the snapshot to store in the snapshot folder corresponding to this test.
  - Generates sequential names when not specified.

- **signal** `AbortSignal` (optional) - Added in: v1.62
  - Cancels the assertion when the signal is aborted.
  - Aborting during retry fails the assertion like a timeout.
  - Aborting before the assertion starts fails without retrying.

- **timeout** `number` (optional)
  - Sets the time in milliseconds to retry the assertion.
  - Defaults to the timeout configured by `TestConfig.expect`.

**Returns**
- `Promise<void>`

**Properties**

**not**

Makes the assertion check for the opposite condition.

**Usage**

For example, this code tests that the page URL doesn't contain "error":

```typescript
await expect(page).not.toHaveURL('error');
```

**Type**
- PageAssertions