Playwright provides methods for comparing page and element screenshots with expected values stored in files.

```typescript
expect(screenshot).toMatchSnapshot('landing-page.png');
```

**Methods**

**toMatchSnapshot(name)**

> **Caution:** `toMatchSnapshot()` is for comparing values such as image buffers with a stored snapshot. To compare page screenshots, use `await expect(page).toHaveScreenshot()` instead.

Ensures that passed value, either a string or a Buffer, matches the expected snapshot stored in the test snapshots directory.

**Usage**

```typescript
// Basic usage.
expect(await page.screenshot()).toMatchSnapshot('landing-page.png');

// Pass options to customize the snapshot comparison and have a generated name.
expect(await page.screenshot()).toMatchSnapshot('landing-page.png', {
  maxDiffPixels: 27, // allow no more than 27 different pixels.
});

// Configure image matching threshold.
expect(await page.screenshot()).toMatchSnapshot('landing-page.png', { threshold: 0.3 });

// Bring some structure to your snapshot files by passing file path segments.
expect(await page.screenshot()).toMatchSnapshot(['landing', 'step2.png']);
expect(await page.screenshot()).toMatchSnapshot(['landing', 'step3.png']);
```

Note that matching snapshots only work with Playwright test runner.

**Arguments**

- **name** `string | Array<string>`
  - Snapshot name.

- **options** `Object` (optional)

- **maxDiffPixelRatio** `number` (optional)
  - Acceptable ratio of differing pixels to total pixels, from `0` to `1`.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **maxDiffPixels** `number` (optional)
  - Acceptable number of differing pixels.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **threshold** `number` (optional)
  - Acceptable perceived color difference in the YIQ color space, from `0` (strict) to `1` (lax).
  - Defaults to the value configured by `TestConfig.expect`, usually `0.2`.

**toMatchSnapshot(options)**

> **Caution:** To compare page screenshots, use `await expect(page).toHaveScreenshot()` instead.

Ensures that passed value, either a string or a Buffer, matches the expected snapshot stored in the test snapshots directory.

**Usage**

```typescript
// Basic usage and the file name is derived from the test name.
expect(await page.screenshot()).toMatchSnapshot();

// Pass options to customize the snapshot comparison and have a generated name.
expect(await page.screenshot()).toMatchSnapshot({
  maxDiffPixels: 27, // allow no more than 27 different pixels.
});

// Configure image matching threshold and snapshot name.
expect(await page.screenshot()).toMatchSnapshot({
  name: 'landing-page.png',
  threshold: 0.3,
});
```

Note that matching snapshots only work with Playwright test runner.

**Arguments**

- **options** `Object` (optional)

- **maxDiffPixelRatio** `number` (optional)
  - Acceptable ratio of differing pixels to total pixels, from `0` to `1`.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **maxDiffPixels** `number` (optional)
  - Acceptable number of differing pixels.
  - Defaults to the value configured by `TestConfig.expect`.
  - `threshold` determines which pixels are considered different.

- **name** `string | Array<string>` (optional)
  - Snapshot name.
  - If not provided, Playwright uses the test name and ordinals when the assertion is called multiple times.

- **threshold** `number` (optional)
  - Acceptable perceived color difference in the YIQ color space, from `0` (strict) to `1` (lax).
  - Defaults to the value configured by `TestConfig.expect`, usually `0.2`.