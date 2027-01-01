Playwright gives you Web-First Assertions with convenience methods for creating assertions that will wait and retry until the expected condition is met.

Consider the following example:

```typescript
import { test, expect } from '@playwright/test';

test('status becomes submitted', async ({ page }) => {
  // ...
  await page.locator('#submit-button').click();
  await expect(page.locator('.status')).toHaveText('Submitted');
});
```

Playwright will be re-testing the node with the selector .status until fetched Node has the "Submitted" text. It will be re-fetching the node and checking it over and over, until the condition is met or until the timeout is reached. You can pass this timeout as an option.

By default, the timeout for assertions is set to 5 seconds.

**Methods**

**expect(response)**

Creates a APIResponseAssertions object for the given APIResponse.

**Usage**

```typescript
import { test, expect } from '@playwright/test';

test('verifies an API response', async ({ request }) => {
  const response = await request.get('/api/users');
  await expect(response).toBeOK();
});
```

**Arguments**

- **response** `APIResponse`
  - API response object to use for assertions.

**Returns**

- APIResponseAssertions

**expect(value)**

Creates a GenericAssertions object for the given value.

**Usage**

```typescript
const statusCode = 200;
const user = { name: 'Playwright', active: true };

expect(statusCode).toBe(200);
expect(user.name).toBe('Playwright');
expect(user.active).toBeTruthy();
```

**Arguments**

- **value** `Object`
  - Value to be asserted.
  - Can be a string, number, object, array, or another JavaScript value.

**Returns**
- GenericAssertions

**expect(locator)**

Creates a LocatorAssertions object for the given Locator.

**Usage**

```typescript
import { test, expect } from '@playwright/test';

test('verifies a page element', async ({ page }) => {
  await page.goto('https://example.com');

  const heading = page.getByRole('heading', { level: 1 });

  await expect(heading).toBeVisible();
  await expect(heading).toHaveText('Example Domain');
});
```

**Arguments**

- **locator** `Locator`
  - Locator object used to identify an element on the page.
  - Used to make assertions about the element's state or content.

**Returns**
- LocatorAssertions

**expect(page)**

Creates a PageAssertions object for the given Page.

**Usage**

```typescript
import { test, expect } from '@playwright/test';

test('verifies page details', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveTitle('Example Domain');
  await expect(page).toHaveURL('https://example.com/');
});
```

**Arguments**

- **page** `Page`
  - Page object used to access and interact with a browser page.
  - Used to make assertions about the page's state, URL, title, or screenshot.

**Returns**
- PageAssertions
