**Introduction**

Playwright includes test assertions in the form of expect function. To make an assertion, call expect(value) and choose a matcher that reflects the expectation. There are many generic matchers like toEqual, toContain, toBeTruthy that can be used to assert any conditions.

```typescript
expect(success).toBeTruthy();
```

Playwright also includes web-specific async matchers that will wait until the expected condition is met. Consider the following example:

```typescript
await expect(page.getByTestId('status')).toHaveText('Submitted');
```
Playwright will be re-testing the element with the test id of status until the fetched element has the "Submitted" text. It will re-fetch the element and check it over and over, until the condition is met or until the timeout is reached. You can either pass this timeout or configure it once via the testConfig.expect value in the test config.

By default, the timeout for assertions is set to 5 seconds. Learn more about various timeouts.

**Auto-retrying assertions**

The following assertions will retry until the assertion passes, or the assertion timeout is reached. Note that retrying assertions are async, so you must await them.

| Assertion | Description |
| --- | --- |
| `await expect(locator).toBeAttached()` | Element is attached |
| `await expect(locator).toBeChecked()` | Checkbox is checked |
| `await expect(locator).toBeDisabled()` | Element is disabled |
| `await expect(locator).toBeEditable()` | Element is editable |
| `await expect(locator).toBeEmpty()` | Container is empty |
| `await expect(locator).toBeEnabled()` | Element is enabled |
| `await expect(locator).toBeFocused()` | Element is focused |
| `await expect(locator).toBeHidden()` | Element is not visible |
| `await expect(locator).toBeInViewport()` | Element intersects viewport |
| `await expect(locator).toBeVisible()` | Element is visible |
| `await expect(locator).toContainText()` | Element contains text |
| `await expect(locator).toContainClass()` | Element has specified CSS classes |
| `await expect(locator).toHaveAccessibleDescription()` | Element has a matching accessible description |
| `await expect(locator).toHaveAccessibleName()` | Element has a matching accessible name |
| `await expect(locator).toHaveAttribute()` | Element has a DOM attribute |
| `await expect(locator).toHaveClass()` | Element has specified CSS class property |
| `await expect(locator).toHaveCount()` | List has exact number of children |
| `await expect(locator).toHaveCSS()` | Element has CSS property |
| `await expect(locator).toHaveId()` | Element has an ID |
| `await expect(locator).toHaveJSProperty()` | Element has a JavaScript property |
| `await expect(locator).toHaveRole()` | Element has a specific ARIA role |
| `await expect(locator).toHaveScreenshot()` | Element has a screenshot |
| `await expect(locator).toHaveText()` | Element matches text |
| `await expect(locator).toHaveValue()` | Input has a value |
| `await expect(locator).toHaveValues()` | Select has options selected |
| `await expect(locator).toMatchAriaSnapshot()` | Element matches the ARIA snapshot |
| `await expect(page).toMatchAriaSnapshot()` | Page matches the ARIA snapshot |
| `await expect(page).toHaveScreenshot()` | Page has a screenshot |
| `await expect(page).toHaveTitle()` | Page has a title |
| `await expect(page).toHaveURL()` | Page has a URL |
| `await expect(response).toBeOK()` | Response has an OK status |

**Non-retrying assertions**

These assertions allow to test any conditions, but do not auto-retry. Most of the time, web pages show information asynchronously, and using non-retrying assertions can lead to a flaky test.

Prefer auto-retrying assertions whenever possible. For more complex assertions that need to be retried, use expect.poll or expect.toPass.

| Assertion | Description |
| --- | --- |
| `expect(value).toBe()` | Value is the same |
| `expect(value).toBeCloseTo()` | Number is approximately equal |
| `expect(value).toBeDefined()` | Value is not `undefined` |
| `expect(value).toBeFalsy()` | Value is falsy, e.g. `false`, `0`, `null`, etc. |
| `expect(value).toBeGreaterThan()` | Number is greater than the expected value |
| `expect(value).toBeGreaterThanOrEqual()` | Number is greater than or equal to the expected value |
| `expect(value).toBeInstanceOf()` | Object is an instance of a class |
| `expect(value).toBeLessThan()` | Number is less than the expected value |
| `expect(value).toBeLessThanOrEqual()` | Number is less than or equal to the expected value |
| `expect(value).toBeNaN()` | Value is `NaN` |
| `expect(value).toBeNull()` | Value is `null` |
| `expect(value).toBeTruthy()` | Value is truthy, i.e. not `false`, `0`, `null`, etc. |
| `expect(value).toBeUndefined()` | Value is `undefined` |
| `expect(value).toContain()` | String contains a substring |
| `expect(value).toContain()` | Array or set contains an element |
| `expect(value).toContainEqual()` | Array or set contains a similar element |
| `expect(value).toEqual()` | Value is similar: deep equality and pattern matching |
| `expect(value).toHaveLength()` | Array or string has the expected length |
| `expect(value).toHaveProperty()` | Object has a property |
| `expect(value).toMatch()` | String matches a regular expression |
| `expect(value).toMatchObject()` | Object contains specified properties |
| `expect(value).toStrictEqual()` | Value is similar, including property types |
| `expect(value).toThrow()` | Function throws an error |

**Asymmetric matchers**

These expressions can be nested in other assertions to allow more relaxed matching against a given condition.

| Matcher | Description |
| --- | --- |
| `expect.any()` | Matches any instance of a class or primitive |
| `expect.anything()` | Matches anything except `null` or `undefined` |
| `expect.arrayContaining()` | Array contains specific elements |
| `expect.arrayOf()` | Array contains elements of a specific type |
| `expect.closeTo()` | Number is approximately equal |
| `expect.objectContaining()` | Object contains specific properties |
| `expect.stringContaining()` | String contains a substring |
| `expect.stringMatching()` | String matches a regular expression |

**Negating matchers**

In general, we can expect the opposite to be true by adding a .not to the front of the matchers:

```typescript
expect(value).not.toEqual(0);
await expect(locator).not.toContainText('some text');
```

**Soft assertions**


Trace viewer
Videos
Visual comparisons
WebView2
Migration
Integrations
Supported languages
GuidesAssertions
Assertions
Introduction
Playwright includes test assertions in the form of expect function. To make an assertion, call expect(value) and choose a matcher that reflects the expectation. There are many generic matchers like toEqual, toContain, toBeTruthy that can be used to assert any conditions.

expect(success).toBeTruthy();

Playwright also includes web-specific async matchers that will wait until the expected condition is met. Consider the following example:

await expect(page.getByTestId('status')).toHaveText('Submitted');

Playwright will be re-testing the element with the test id of status until the fetched element has the "Submitted" text. It will re-fetch the element and check it over and over, until the condition is met or until the timeout is reached. You can either pass this timeout or configure it once via the testConfig.expect value in the test config.

By default, the timeout for assertions is set to 5 seconds. Learn more about various timeouts.

Auto-retrying assertions
The following assertions will retry until the assertion passes, or the assertion timeout is reached. Note that retrying assertions are async, so you must await them.

Assertion	Description
await expect(locator).toBeAttached()	Element is attached
await expect(locator).toBeChecked()	Checkbox is checked
await expect(locator).toBeDisabled()	Element is disabled
await expect(locator).toBeEditable()	Element is editable
await expect(locator).toBeEmpty()	Container is empty
await expect(locator).toBeEnabled()	Element is enabled
await expect(locator).toBeFocused()	Element is focused
await expect(locator).toBeHidden()	Element is not visible
await expect(locator).toBeInViewport()	Element intersects viewport
await expect(locator).toBeVisible()	Element is visible
await expect(locator).toContainText()	Element contains text
await expect(locator).toContainClass()	Element has specified CSS classes
await expect(locator).toHaveAccessibleDescription()	Element has a matching accessible description
await expect(locator).toHaveAccessibleName()	Element has a matching accessible name
await expect(locator).toHaveAttribute()	Element has a DOM attribute
await expect(locator).toHaveClass()	Element has specified CSS class property
await expect(locator).toHaveCount()	List has exact number of children
await expect(locator).toHaveCSS()	Element has CSS property
await expect(locator).toHaveId()	Element has an ID
await expect(locator).toHaveJSProperty()	Element has a JavaScript property
await expect(locator).toHaveRole()	Element has a specific ARIA role
await expect(locator).toHaveScreenshot()	Element has a screenshot
await expect(locator).toHaveText()	Element matches text
await expect(locator).toHaveValue()	Input has a value
await expect(locator).toHaveValues()	Select has options selected
await expect(locator).toMatchAriaSnapshot()	Element matches the Aria snapshot
await expect(page).toMatchAriaSnapshot()	Page matches the Aria snapshot
await expect(page).toHaveScreenshot()	Page has a screenshot
await expect(page).toHaveTitle()	Page has a title
await expect(page).toHaveURL()	Page has a URL
await expect(response).toBeOK()	Response has an OK status
Non-retrying assertions
These assertions allow to test any conditions, but do not auto-retry. Most of the time, web pages show information asynchronously, and using non-retrying assertions can lead to a flaky test.

Prefer auto-retrying assertions whenever possible. For more complex assertions that need to be retried, use expect.poll or expect.toPass.

Assertion	Description
expect(value).toBe()	Value is the same
expect(value).toBeCloseTo()	Number is approximately equal
expect(value).toBeDefined()	Value is not undefined
expect(value).toBeFalsy()	Value is falsy, e.g. false, 0, null, etc.
expect(value).toBeGreaterThan()	Number is more than
expect(value).toBeGreaterThanOrEqual()	Number is more than or equal
expect(value).toBeInstanceOf()	Object is an instance of a class
expect(value).toBeLessThan()	Number is less than
expect(value).toBeLessThanOrEqual()	Number is less than or equal
expect(value).toBeNaN()	Value is NaN
expect(value).toBeNull()	Value is null
expect(value).toBeTruthy()	Value is truthy, i.e. not false, 0, null, etc.
expect(value).toBeUndefined()	Value is undefined
expect(value).toContain()	String contains a substring
expect(value).toContain()	Array or set contains an element
expect(value).toContainEqual()	Array or set contains a similar element
expect(value).toEqual()	Value is similar - deep equality and pattern matching
expect(value).toHaveLength()	Array or string has length
expect(value).toHaveProperty()	Object has a property
expect(value).toMatch()	String matches a regular expression
expect(value).toMatchObject()	Object contains specified properties
expect(value).toStrictEqual()	Value is similar, including property types
expect(value).toThrow()	Function throws an error
Asymmetric matchers
These expressions can be nested in other assertions to allow more relaxed matching against a given condition.

Matcher	Description
expect.any()	Matches any instance of a class/primitive
expect.anything()	Matches anything
expect.arrayContaining()	Array contains specific elements
expect.arrayOf()	Array contains elements of specific type
expect.closeTo()	Number is approximately equal
expect.objectContaining()	Object contains specific properties
expect.stringContaining()	String contains a substring
expect.stringMatching()	String matches a regular expression

**Negating matchers**
In general, we can expect the opposite to be true by adding a .not to the front of the matchers:

```typescript
expect(value).not.toEqual(0);
await expect(locator).not.toContainText('some text');
```

**Soft assertions**

By default, failed assertion will terminate test execution. Playwright also supports soft assertions: failed soft assertions do not terminate test execution, but mark the test as failed

```typescript
// Make a few checks that will not stop the test when failed...
await expect.soft(page.getByTestId('status')).toHaveText('Success');
await expect.soft(page.getByTestId('eta')).toHaveText('1 day');

// ... and continue the test to check more things.
await page.getByRole('link', { name: 'next page' }).click();
await expect.soft(page.getByRole('heading', { name: 'Make another order' })).toBeVisible();
```

At any point during test execution, you can check whether there were any soft assertion failures:


```typescript
// Make a few checks that will not stop the test when failed...
await expect.soft(page.getByTestId('status')).toHaveText('Success');
await expect.soft(page.getByTestId('eta')).toHaveText('1 day');

// Avoid running further if there were soft assertion failures.
expect(test.info().errors).toHaveLength(0);

```

**Custom expect message**

You can specify a custom expect message as a second argument to the expect function, for example:

```typescript
await expect(page.getByText('Name'), 'should be logged in').toBeVisible();
```

This message will be shown in reporters, both for passing and failing expects, providing more context about the assertion.

When expect passes, you might see a successful step like this:

```text
✅ should be logged in    @example.spec.ts:18
```

When expect fails, the error would look like this:


```text
    Error: should be logged in

    Call log:
      - expect.toBeVisible with timeout 5000ms
      - waiting for "getByText('Name')"


      2 |
      3 | test('example test', async({ page }) => {
    > 4 |   await expect(page.getByText('Name'), 'should be logged in').toBeVisible();
        |                                                                  ^
      5 | });
      6 |

```

Soft assertions also support custom message:

```typescript
expect.soft(value, 'my soft assertion').toBe(56);
```

**expect.configure**
    
You can create your own pre-configured expect instance to have its own defaults such as timeout and soft.

```typescript
const slowExpect = expect.configure({ timeout: 10000 });
await slowExpect(locator).toHaveText('Submit');

// Always do soft assertions.
const softExpect = expect.configure({ soft: true });
await softExpect(locator).toHaveText('Submit');
```

**expect.poll**

You can convert any synchronous expect to an asynchronous polling one using expect.poll.

The following method will poll given function until it returns HTTP status 200:

```typescript
await expect.poll(async () => {
  const response = await page.request.get('https://api.example.com');
  return response.status();
}, {
  // Custom expect message for reporting, optional.
  message: 'make sure API eventually succeeds',
  // Poll for 10 seconds; defaults to 5 seconds. Pass 0 to disable timeout.
  timeout: 10000,
}).toBe(200);
```

You can also specify custom polling intervals:

```typescript
await expect.poll(async () => {
  const response = await page.request.get('https://api.example.com');
  return response.status();
}, {
  // Wait 1s, then 2s, then 10s between polls. The final interval repeats.

  /*
Yes. With intervals: [1_000, 2_000, 10_000], Playwright waits 1 second, then 2 seconds, then repeats the final 10-second interval until the assertion passes or the 60-second timeout is reached. The timeout limits the total polling duration.
  */
  intervals: [1_000, 2_000, 10_000],
  timeout: 60_000
}).toBe(200);

```

> [!NOTE]
> With `timeout: 10000` and no custom intervals, polling uses Playwright's default delays: `100ms`, `250ms`, `500ms`, then `1 second` repeatedly until the assertion passes or the 10-second timeout is reached.

You can combine expect.soft with expect.poll to perform soft assertions in polling logic. This allows the test to continue even if the assertion inside poll fails.

```typescript
await expect.soft.poll(async () => {
  const response = await page.request.get('https://api.example.com');
  return response.status();
}).toBe(200);
```

expect.configure({ soft: true }) also chains with expect.poll and is useful when you want to reuse a configured instance.

```typescript
const softExpect = expect.configure({ soft: true });
await softExpect.poll(async () => {
  const response = await page.request.get('https://api.example.com');
  return response.status();
}).toBe(200);
```

or below can also be used

```typescript
const customExpect = expect.configure({
  timeout: 10_000,
  soft: true,
});
```

**expect.toPass**

You can retry blocks of code until they are passing successfully.

```typescript
await expect(async () => {
  const response = await page.request.get('https://api.example.com');
  expect(response.status()).toBe(200);
}).toPass();
```

You can also specify custom timeout and retry intervals:

```typescript
await expect(async () => {
  const response = await page.request.get('https://api.example.com');
  expect(response.status()).toBe(200);
}).toPass({
  // Probe, wait 1s, probe, wait 2s, probe, wait 10s, probe, wait 10s, probe
  // ... Defaults to [100, 250, 500, 1000].
  intervals: [1_000, 2_000, 10_000],
  timeout: 60_000
});
```

> [!NOTE]
> By default, `toPass()` has a timeout of `0` and does not use the custom `expect` timeout. Set the `timeout` option on `toPass()` to control its retry duration.

**Add custom matchers using expect.extend**

You can extend Playwright assertions by providing custom matchers. These matchers will be available on the expect object.

In this example we add a custom toHaveAmount function. Custom matcher should return a pass flag indicating whether the assertion passed, and a message callback that's used when the assertion fails.


```typescript
import { expect, test, type Locator } from '@playwright/test';

const customExpect = expect.extend({
  async toHaveAmount(locator: Locator, expectedAmount: number) {
    const actualAmount = await locator.getAttribute('data-amount');
    const pass = actualAmount === String(expectedAmount);

    return {
      pass,
      message: () =>
        `expected locator to have amount ${expectedAmount}, but received ${actualAmount}`,
    };
  },
});

test('custom matcher example', async ({ page }) => {
  await page.setContent('<button data-amount="5">Add to cart</button>');

  await customExpect(page.getByRole('button', { name: 'Add to cart' }))
    .toHaveAmount(5);
});
```

**Generic custom matchers**

When a custom matcher should work with different value types, TypeScript may not know the value's type when you call it.

To help TypeScript:

- Add the matcher's type signature to the `PlaywrightTest.Matchers` interface.
- Use its `T` type parameter to represent the value passed to `expect()`.
- If the matcher uses `this`, declare its type explicitly so TypeScript knows which matcher utilities are available.

For example, this matcher compares two values using strict equality (`===`):

```typescript
import { expect as baseExpect, test, type ExpectMatcherState } from '@playwright/test';

declare global {
  namespace PlaywrightTest {
    interface Matchers<R, T = unknown> {
      toBeSameAs(expected: T): R;
    }
  }
}

const expect = baseExpect.extend({
  toBeSameAs<T>(this: ExpectMatcherState, received: T, expected: T) {
    return {
      pass: received === expected,
      message: () =>
        `Expected ${this.utils.printReceived(received)} ${this.isNot ? 'not ' : ''}to be ${this.utils.printExpected(expected)}`,
    };
  },
});

test('generic custom matcher', () => {
  expect('hello').toBeSameAs('hello');
  expect(42).toBeSameAs(42);
});
```

- In the first assertion, `T` represents a string; in the second, it represents a number.
- `R` represents the assertion's return type. The explicit `this: ExpectMatcherState` gives the implementation access to matcher state and utilities.
- This matcher checks the value once; it does not automatically retry.
- Like `===`, it compares objects by reference, not by their contents.

**Compatibility with expect library**

> [!NOTE]
> Do not confuse Playwright's `expect` with the `expect` library. The latter is not fully integrated with the Playwright test runner, so use Playwright's own `expect`.

**Combine custom matchers from multiple modules**

You can combine custom matchers from multiple files or modules.


For example, define one matcher in each file:

```typescript
// numberMatchers.ts
import { expect as baseExpect } from '@playwright/test';

export const numberExpect = baseExpect.extend({
  toBeEven(received: number) {
    return {
      pass: received % 2 === 0,
      message: () => `Expected ${received} to be even`,
    };
  },
});
```

```typescript
// stringMatchers.ts
import { expect as baseExpect } from '@playwright/test';

export const stringExpect = baseExpect.extend({
  toBeHello(received: string) {
    return {
      pass: received === 'hello',
      message: () => `Expected ${received} to be hello`,
    };
  },
});
```

Combine them with `mergeExpects()` and use both in a test:

```typescript
// example.spec.ts
import { mergeExpects, test } from '@playwright/test';
import { numberExpect } from './numberMatchers';
import { stringExpect } from './stringMatchers';

const expect = mergeExpects(numberExpect, stringExpect);

test('combined matchers', () => {
  expect(4).toBeEven();
  expect('hello').toBeHello();
});
```

```typescript
//fixtures.ts
import { mergeTests, mergeExpects } from '@playwright/test';
import { test as dbTest, expect as dbExpect } from 'database-test-utils';
import { test as a11yTest, expect as a11yExpect } from 'a11y-test-utils';

export const expect = mergeExpects(dbExpect, a11yExpect);
export const test = mergeTests(dbTest, a11yTest);

```


```typescript
//test.spec.ts

import { test, expect } from './fixtures';

test('passes', async ({ database }) => {
  await expect(database).toHaveDatabaseUser('admin');
});
```

