The APIResponseAssertions class provides assertion methods that can be used to make assertions about the APIResponse in the tests.

```typescript
import { test, expect } from '@playwright/test';

test('navigates to login', async ({ page }) => {
  // ...
  const response = await page.request.get('https://playwright.dev');
  await expect(response).toBeOK();
});
```

**Methods**

Ensures the response status code is within 200..299 range.

await expect(response).toBeOK();

**Returns**
- `Promise<void>`

**Properties**

**not**

Makes the assertion check for the opposite condition.

**Usage**

For example, this code tests that the response status is not successful:

```typescript
await expect(response).not.toBeOK();
```
