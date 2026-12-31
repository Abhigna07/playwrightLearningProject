The LocatorAssertions class provides assertion methods that can be used to make assertions about the Locator state in the tests.

```typescript
import { test, expect } from '@playwright/test';

test('status becomes submitted', async ({ page }) => {
  // ...
  await page.getByRole('button').click();
  await expect(page.locator('.status')).toHaveText('Submitted');
});
```

**Question**

what happens If I write as below
expect(await page.locator('.status')).toHaveText('Submitted');

**Answer**

page.locator('.status') returns a Locator, not a promise. So await there has no practical effect: it does not wait for the element or its text.

The issue is that your line doesn’t await the assertion.

**Methods**

**toBeAttached**

Ensures that Locator points to an element that is connected to a Document or a ShadowRoot.

**Usage**

```typescript
await expect(page.locator('.status')).toBeAttached({ attached: true });
await expect(page.locator('.loading-spinner')).toBeAttached({ attached: false });
await expect(page.getByText('Hidden text')).toBeAttached();
```

`attached: true` asserts that the element is in the DOM. Set `attached: false` to assert that it is not attached to the DOM.
**Arguments**

- `options` Object (optional)
  - `attached` boolean (optional): Set to `false` to assert that the element is not attached. Defaults to `true`.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeChecked**

Ensures the Locator points to a checked input.

**Usage**

```typescript
const newsletterCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
const termsCheckbox = page.getByRole('checkbox', { name: 'Accept terms' });
const selectAllCheckbox = page.getByRole('checkbox', { name: 'Select all items' });

await expect(newsletterCheckbox).toBeChecked({ checked: true });
await expect(termsCheckbox).toBeChecked({ checked: false });
await expect(selectAllCheckbox).toBeChecked({ indeterminate: true });
```

Use `checked: true` to assert that a checkbox is selected and `checked: false` to assert that it is not selected. Use `indeterminate: true` to assert that a checkbox is in a mixed state, such as when only some items in a group are selected. The `indeterminate` option cannot be combined with `checked`.

**Arguments**
- `options` Object (optional)
  - `checked` boolean (optional; added in v1.18): State to assert. Defaults to checked. Cannot be used when `indeterminate` is `true`.
  - `indeterminate` boolean (optional; added in v1.50): Asserts that the element is in the indeterminate (mixed) state. Supported only for checkboxes and radio buttons. Cannot be `true` when `checked` is provided.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeDisabled**

Ensures the Locator points to a disabled element. Element is disabled if it has "disabled" attribute or is disabled via 'aria-disabled'. Note that only native control elements such as HTML button, input, select, textarea, option, optgroup can be disabled by setting "disabled" attribute. "disabled" attribute on other elements is ignored by the browser.

**Usage**

```typescript
const locator = page.locator('button.submit');
await expect(locator).toBeDisabled();
```
**Arguments**

- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeEditable**

Ensures the Locator points to an editable element.

**Usage**

```typescript
const emailInput = page.getByRole('textbox', { name: 'Email' });
const accountIdInput = page.getByRole('textbox', { name: 'Account ID' });

await expect(emailInput).toBeEditable({ editable: true });
await expect(accountIdInput).toBeEditable({ editable: false });
const locator = page.getByRole('textbox');
await expect(locator).toBeEditable();
```

Use `editable: true` to assert that the element can be edited, or `editable: false` to assert that it cannot be edited, for example, because it is read-only or disabled. The option defaults to `true`, so `toBeEditable()` checks that the element is editable.

**Arguments**

- `options` Object (optional)
  - `editable` boolean (optional; added in v1.26): Set to `false` to assert that the element is not editable. Defaults to `true`.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeEmpty**

Ensures the Locator points to an empty editable element or to a DOM node that has no text.

**Usage**

Example DOM:

```html
<div data-testid="status-message"></div>
```

Assert that the DOM element has no text:

```typescript
await expect(page.getByTestId('status-message')).toBeEmpty();
```

`toBeEmpty()` checks that the matched element exists and has no text. It does not assert that the element is absent from the DOM.

**Arguments**

- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeEnabled**

Ensures the Locator points to an enabled element.

**Usage**

```typescript
const locator = page.locator('button.submit');
await expect(locator).toBeEnabled();

const enabledButton = page.getByRole('button', { name: 'Continue' });
await expect(enabledButton).toBeEnabled({ enabled: true });

const disabledButton = page.getByRole('button', { name: 'Submit order' });
await expect(disabledButton).toBeEnabled({ enabled: false });
```

The `enabled` option sets the state to assert. Use `enabled: true` to verify that an element is enabled and `enabled: false` to verify that it is disabled. It defaults to `true`, so `toBeEnabled()` without options also asserts that the element is enabled.

**Arguments**

- `options` Object (optional)
  - `enabled` boolean (optional; added in v1.26): Set to `false` to assert that the element is disabled. Defaults to `true`.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeFocused**

Ensures the Locator points to a focused DOM node.

**Usage**

```typescript
const locator = page.getByRole('textbox');
await expect(locator).toBeFocused();
```

**Arguments**
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeHidden**

Ensures that Locator either does not resolve to any DOM node, or resolves to a non-visible one.

**Usage**

```typescript
const locator = page.locator('.my-element');
await expect(locator).toBeHidden();
```

**Arguments**
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeInViewport**

Ensures the Locator points to an element that intersects viewport, according to the intersection observer API.

**Usage**


```typescript
const locator = page.getByRole('button');
// Make sure at least some part of element intersects viewport.
await expect(locator).toBeInViewport();
// Make sure element is fully outside of viewport.
await expect(locator).not.toBeInViewport();
// Make sure that at least half of the element intersects viewport.
await expect(locator).toBeInViewport({ ratio: 0.5 });
```

For example, on a checkout page, set a mobile-sized viewport and verify that at least half of the “Place order” button is visible:

```typescript
await page.setViewportSize({ width: 375, height: 667 });
const placeOrderButton = page.getByRole('button', { name: 'Place order' });
await expect(placeOrderButton).toBeInViewport({ ratio: 0.5 });
```

**Arguments**

- `options` Object (optional)
  - `ratio` number (optional): Minimum proportion of the element that must intersect the viewport. Defaults to `0`, which passes when any positive portion intersects.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toBeVisible**

Ensures that Locator points to an attached and visible DOM node.

To check that at least one element from the list is visible, use locator.first().

**Usage**

```typescript
// A specific element is visible.
await expect(page.getByText('Welcome')).toBeVisible();

// At least one item in the list is visible.
await expect(page.getByTestId('todo-item').first()).toBeVisible();

// At least one of the two elements is visible, possibly both.
await expect(
    page.getByRole('button', { name: 'Sign in' })
        .or(page.getByRole('button', { name: 'Sign up' }))
        .first()
).toBeVisible();

// Explicitly assert that an element is visible.
await expect(page.getByRole('button', { name: 'Continue' }))
    .toBeVisible({ visible: true });

// Assert that an element is not visible.
await expect(page.getByRole('status'))
    .toBeVisible({ visible: false });

```

Use `visible: true` to assert that the element is attached and visible. Use `visible: false` to assert that it is not visible. The option defaults to `true`, so the existing `toBeVisible()` examples already assert visibility.

**Arguments**

- `options` Object (optional)
  - `visible` boolean (optional; added in v1.26): Set to `false` to assert that the element is not visible. Defaults to `true`.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

  **Returns**
- `Promise<void>`

**toContainClass**

Ensures the Locator points to an element with given CSS classes. All classes from the asserted value, separated by spaces, must be present in the Element.classList in any order.

**Usage**

```html
<div class='middle selected row' id='component'></div>
```

```typescript
const locator = page.locator('#component');
await expect(locator).toContainClass('middle selected row');
await expect(locator).toContainClass('selected');
await expect(locator).toContainClass('row middle');
```

`toContainClass('row middle')` passes for this element because both classes are present, regardless of order. Additional classes, such as `selected`, do not cause the assertion to fail.

When an array is passed, the method asserts that the list of elements located matches the corresponding list of expected class lists. Each element's class attribute is matched against the corresponding class in the array:

```html
<div class='list'>
  <div class='component inactive'></div>
  <div class='component active'></div>
  <div class='component inactive'></div>
</div>
```

```typescript
const locator = page.locator('.list > .component');
await expect(locator).toContainClass(['inactive', 'active', 'inactive']);
```
For one element, `expected` can be a space-separated string; every listed class must be present, and their order does not matter. For multiple elements, pass an array with one expected class string per element.

```typescript
const singleComponent = page.locator('#component');
await expect(singleComponent).toContainClass('row middle');

const componentItems = page.locator('.list > .component');
await expect(componentItems).toContainClass([
  'component inactive',
  'component active',
  'component inactive',
]);
```

The expected array must have one value for each element matched by the locator. Since `componentItems` matches three elements, this fails with only two expected values:

```typescript
// ✖ Three elements match, but only two expected values are provided.
await expect(componentItems).toContainClass([
  'component inactive',
  'component active',
]);
```

To assert only the first two elements, narrow the locator so it also matches two:

```typescript
const firstTwoComponents = page.locator('.list > .component:nth-child(-n+2)');
await expect(firstTwoComponents).toContainClass([
  'component inactive',
  'component active',
]);
```

**Arguments**

- `expected` string | `Array<string>`: Expected class names separated by spaces, or an array of class-name strings to assert multiple elements.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

  **Returns**
- `Promise<void>`

**toContainText**

Ensures the Locator points to an element that contains the given text. All nested elements will be considered when computing the text content of the element. You can use regular expressions for the value as well.

**Usage**

```typescript
const locator = page.locator('.title');
await expect(locator).toContainText('substring');
await expect(locator).toContainText(/\d messages/);
```

If you pass an array as an expected value, the expectations are:

- The Locator resolves to a list of elements.
- Elements from a subset of this list contain the corresponding text from the expected array.
- The matching subset of elements has the same order as the expected array.
- Each text value from the expected array is matched by an element from the list.

For example, consider the following list:

```html
<ul>
  <li>Item Text 1</li>
  <li>Item Text 2</li>
  <li>Item Text 3</li>
</ul>
```

Let's see how we can use the assertion:

```typescript
// ✓ Contains the right items in the right order
await expect(page.locator('ul > li')).toContainText(['Text 1', 'Text 3']);

// ✖ Wrong order
await expect(page.locator('ul > li')).toContainText(['Text 3', 'Text 2']);

// ✖ No item contains this text
await expect(page.locator('ul > li')).toContainText(['Some 33']);

// ✓ The outer list's text includes its children, but this does not check each list item individually.
await expect(page.locator('ul')).toContainText(['Text 3']);
```

**Arguments**

- `expected` string | `RegExp` | `Array<string | RegExp>` (added in v1.18): Expected substring, regular expression, or an array of these.
- `options` Object (optional)
  - `ignoreCase` boolean (optional; added in v1.23): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.
  - `useInnerText` boolean (optional; added in v1.18): Uses `element.innerText` instead of `element.textContent` when retrieving the DOM node's text.

**Returns**
- `Promise<void>`

**toHaveAccessibleDescription**

Ensures the Locator points to an element with a given accessible description.

**Usage**

```typescript
const locator = page.getByTestId('save-button');
await expect(locator).toHaveAccessibleDescription('Save results to disk');
```

Practical example: verify the helper text associated with a button through `aria-describedby`.

```html
<button aria-describedby="save-help">Save draft</button>
<p id="save-help">Saves your changes as a draft. You can publish it later.</p>
```

```typescript
const saveDraftButton = page.getByRole('button', { name: 'Save draft' });
await expect(saveDraftButton).toHaveAccessibleDescription(
  'Saves your changes as a draft. You can publish it later.'
);
```

**Arguments**

- `description` string | `RegExp`: Expected accessible description.
- `options` Object (optional)
  - `ignoreCase` boolean (optional): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveAccessibleErrorMessage**

Ensures the Locator points to an element with a given aria errormessage.

**Usage**

```typescript
const locator = page.getByTestId('username-input');
await expect(locator).toHaveAccessibleErrorMessage('Username is required.');
```

Practical example: associate a validation message with an invalid username field using `aria-errormessage`, then assert that Playwright detects it:

```html
<label for="username">Username</label>
<input id="username" aria-invalid="true" aria-errormessage="username-error">
<p id="username-error">Username is required.</p>
```

```typescript
const usernameInput = page.getByLabel('Username');
await expect(usernameInput).toHaveAccessibleErrorMessage('Username is required.');
```

**Arguments**

- `errorMessage` string | `RegExp`: Expected accessible error message.
- `options` Object (optional)
  - `ignoreCase` boolean (optional): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveAccessibleName**

Ensures the Locator points to an element with a given accessible name.

**Usage**

```typescript
const locator = page.getByTestId('save-button');
await expect(locator).toHaveAccessibleName('Save to disk');
```

Practical example: verify that an icon-only close button has an accessible name for assistive technology:

```html
<button data-testid="close-button" aria-label="Close dialog">×</button>
```

```typescript
const closeButton = page.getByTestId('close-button');
await expect(closeButton).toHaveAccessibleName('Close dialog');
```

**Arguments**

- `name` string | `RegExp`: Expected accessible name.
- `options` Object (optional)
  - `ignoreCase` boolean (optional): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

  **Returns**
- `Promise<void>`

**toHaveAttribute(name, value)**

Ensures the Locator points to an element with given attribute.

**Usage**

```typescript
const locator = page.locator('input');
await expect(locator).toHaveAttribute('type', 'text');
```

Practical example: verify that a privacy-policy link points to the correct page and opens in a new tab:

```html
<a href="/privacy" target="_blank">Privacy policy</a>
```

```typescript
const privacyLink = page.getByRole('link', { name: 'Privacy policy' });
await expect(privacyLink).toHaveAttribute('href', '/privacy');
await expect(privacyLink).toHaveAttribute('target', '_blank');
```

**Arguments**

- `name` string (added in v1.18): Attribute name.
- `value` string | `RegExp` (added in v1.18): Expected attribute value.
- `options` Object (optional)
  - `ignoreCase` boolean (optional; added in v1.40): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveAttribute(name)**

Ensures the Locator points to an element with given attribute. The method will assert attribute presence.

```typescript
const locator = page.locator('input');
// Assert attribute existence.
await expect(locator).toHaveAttribute('disabled');
await expect(locator).not.toHaveAttribute('open');
```

**Usage**

```typescript
await expect(locator).toHaveAttribute(name);
await expect(locator).toHaveAttribute(name, options);
```

**Arguments**

- `name` string: Attribute name.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveClass**

Ensures the Locator points to an element with given CSS classes. When a string is provided, it must fully match the element's class attribute. To match individual classes use expect(locator).toContainClass().

**Usage**

```html
<div class='middle selected row' id='component'></div>
```
```typescript
const locator = page.locator('#component');
await expect(locator).toHaveClass('middle selected row');
await expect(locator).toHaveClass(/(^|\s)selected(\s|$)/);
```

When an array is passed, the method asserts that the list of elements located matches the corresponding list of expected class values. Each element's class attribute is matched against the corresponding string or regular expression in the array:

```typescript
const locator = page.locator('.list > .component');
await expect(locator).toHaveClass(['component', 'component selected', 'component']);
```

Practical example: verify that a task list renders each task with the expected status class:

```html
<ul data-testid="task-list">
  <li class="task completed">Write tests</li>
  <li class="task pending">Review changes</li>
  <li class="task completed">Update documentation</li>
</ul>
```

```typescript
const tasks = page.getByTestId('task-list').locator('li');
await expect(tasks).toHaveClass([
  'task completed',
  'task pending',
  'task completed',
]);
```

**Arguments**

- `expected` string | `RegExp` | `Array<string | RegExp>` (added in v1.18): Expected class, regular expression, or an array of these.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveCount**

Ensures the Locator resolves to an exact number of DOM nodes.

**Usage**

```typescript
const list = page.locator('list > .component');
await expect(list).toHaveCount(3);
```

**Arguments**

- `count` number (added in v1.18): Expected count.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveCSS**

Ensures the Locator resolves to an element with the given computed CSS style.

**Usage**

```typescript
const locator = page.getByRole('button');
await expect(locator).toHaveCSS('display', 'flex');
```

Without the `pseudo` option, `toHaveCSS` checks the matched element itself. For example, verify that a primary button uses a flex layout:

```html
<button class="primary">Save</button>
<style>
  .primary {
    display: flex;
  }
</style>
```

```typescript
const saveButton = page.getByRole('button', { name: 'Save' });
await expect(saveButton).toHaveCSS('display', 'flex');
```

Practical example: verify that a required-field asterisk is rendered by the label's `::after` pseudo-element:

```html
<label class="required" for="email">Email</label>
<input id="email" type="email">
<style>
  .required::after {
    content: "*";
    color: red;
  }
</style>
```

```typescript
const emailLabel = page.locator('label[for="email"]');
await expect(emailLabel).toHaveCSS('content', '"*"', { pseudo: 'after' });


```

**Arguments**

- `name` string (added in v1.18): CSS property name.
- `value` string | `RegExp` (added in v1.18): Expected CSS property value.
- `options` Object (optional)
  - `pseudo` `"before"` | `"after"` (optional; added in v1.60): Pseudo-element to read computed styles from.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveId**

Ensures the Locator points to an element with the given DOM Node ID.

**Usage**

```typescript
const locator = page.getByRole('textbox');
await expect(locator).toHaveId('lastname');
```

Practical example: verify that the Email label is associated with the expected form field:

```html
<label for="email-address">Email</label>
<input id="email-address" type="email">
```

```typescript
const emailInput = page.getByLabel('Email');
await expect(emailInput).toHaveId('email-address');
```

**Arguments**

- `id` string | `RegExp` (added in v1.18): Expected element ID.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveJSProperty**

Ensures the Locator points to an element with given JavaScript property. Note that this property can be of a primitive type as well as a plain serializable JavaScript object.

**Note:** Common DOM JavaScript properties include `value`, `checked`, `disabled`, `open`, `selected`, and `indeterminate`; media elements also have properties such as `paused` and `currentTime`. These represent runtime state and may differ from HTML attributes. Prefer dedicated assertions such as `toHaveValue()` or `toBeChecked()` when available.

**Usage**

```typescript
const locator = page.locator('.component');
await expect(locator).toHaveJSProperty('loaded', true);
```

Practical example: after opening a delete-confirmation dialog, verify that its JavaScript `open` property is `true`:

```html
<button id="delete-item">Delete item</button>
<dialog id="delete-confirmation">Are you sure you want to delete this item?</dialog>
<script>
  document.querySelector('#delete-item').addEventListener('click', () => {
    document.querySelector('#delete-confirmation').showModal();
  });
</script>
```

```typescript
await page.getByRole('button', { name: 'Delete item' }).click();
await expect(page.locator('#delete-confirmation')).toHaveJSProperty('open', true);
```

**Arguments**

- `name` string (added in v1.18): JavaScript property name.
- `value` Object (added in v1.18): Expected property value.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.


**Returns**
- `Promise<void>`

**toHaveRole**

Ensures the Locator points to an element with a given ARIA role.

Note that role is matched as a string, disregarding the ARIA role hierarchy. For example, asserting a superclass role "checkbox" on an element with a subclass role "switch" will fail.

Normal usage example: confirm that a profile link is exposed with the `link` role:

```html
<a data-testid="profile-link" href="/profile">Profile</a>
```

```typescript
const profileLink = page.getByTestId('profile-link');
await expect(profileLink).toHaveRole('link');
```

Practical example: a dark-mode toggle uses the `switch` role. Assert that exact role; `toHaveRole('checkbox')` would fail even though `switch` is related to `checkbox` in the ARIA role hierarchy.

```html
<div data-testid="dark-mode-toggle" role="switch" aria-checked="true" aria-label="Dark mode"></div>
```

```typescript
const darkModeToggle = page.getByTestId('dark-mode-toggle');
await expect(darkModeToggle).toHaveRole('switch');
// This would fail because the element's role is "switch", not "checkbox".
// await expect(darkModeToggle).toHaveRole('checkbox');
```

**Usage**

```typescript
const locator = page.getByTestId('save-button');
await expect(locator).toHaveRole('button');
```

**Arguments**

- `role` `"alert"` | `"alertdialog"` | `"application"` | `"article"` | `"banner"` | `"blockquote"` | `"button"` | `"caption"` | `"cell"` | `"checkbox"` | `"code"` | `"columnheader"` | `"combobox"` | `"complementary"` | `"contentinfo"` | `"definition"` | `"deletion"` | `"dialog"` | `"directory"` | `"document"` | `"emphasis"` | `"feed"` | `"figure"` | `"form"` | `"generic"` | `"grid"` | `"gridcell"` | `"group"` | `"heading"` | `"img"` | `"insertion"` | `"link"` | `"list"` | `"listbox"` | `"listitem"` | `"log"` | `"main"` | `"marquee"` | `"math"` | `"meter"` | `"menu"` | `"menubar"` | `"menuitem"` | `"menuitemcheckbox"` | `"menuitemradio"` | `"navigation"` | `"none"` | `"note"` | `"option"` | `"paragraph"` | `"presentation"` | `"progressbar"` | `"radio"` | `"radiogroup"` | `"region"` | `"row"` | `"rowgroup"` | `"rowheader"` | `"scrollbar"` | `"search"` | `"searchbox"` | `"separator"` | `"slider"` | `"spinbutton"` | `"status"` | `"strong"` | `"subscript"` | `"superscript"` | `"switch"` | `"tab"` | `"table"` | `"tablist"` | `"tabpanel"` | `"term"` | `"textbox"` | `"time"` | `"timer"` | `"toolbar"` | `"tooltip"` | `"tree"` | `"treegrid"` | `"treeitem"`: Required ARIA role.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveScreenshot(name)**

This function will wait until two consecutive locator screenshots yield the same result, and then compare the last screenshot with the expectation.

**Usage**


```typescript
const locator = page.getByRole('button');
await expect(locator).toHaveScreenshot('image.png');

// Store the snapshot in the WebP format.
await expect(locator).toHaveScreenshot('image.webp');
```

Practical example: save a visual baseline for an order summary so later test runs can catch unintended layout or styling changes:

```html
<section data-testid="order-summary">
  <h2>Order summary</h2>
  <p>2 items</p>
  <strong>Total: $42.00</strong>
</section>
```

```typescript
const orderSummary = page.getByTestId('order-summary');
await expect(orderSummary).toHaveScreenshot('order-summary.png');
```

Note that screenshot assertions only work with Playwright test runner.

**Arguments**

- `name` string | `Array<string>`: Snapshot name. Must have a `.png` or `.webp` extension; the screenshot is captured in that lossless format.
- `options` Object (optional)

  - `animations` `"disabled"` | `"allow"` (optional): When `"disabled"` (the default), stops CSS animations, transitions, and Web Animations:
    - Finite animations are fast-forwarded to completion, firing `transitionend`.
    - Infinite animations are canceled to their initial state, then played over after the screenshot.
    - `caret` `"hide"` | `"initial"` (optional): `"hide"` (the default) hides the text caret; `"initial"` leaves caret behavior unchanged.
    - `mask` `Array<Locator>` (optional): Locators to cover with a pink `#FF00FF` box in the screenshot. Use `maskColor` to customize the color. Masking also applies to invisible elements.
    - `maskColor` string (optional; added in v1.35): Mask overlay color in CSS color format. Defaults to pink (`#FF00FF`).
    - `maxDiffPixelRatio` number (optional): Maximum acceptable ratio of differing pixels, from `0` to `1`. Its default is configurable with `TestConfig.expect`. `threshold` determines which pixels count as different.
    - `maxDiffPixels` number (optional): Maximum acceptable number of differing pixels. Its default is configurable with `TestConfig.expect`. `threshold` determines which pixels count as different.
    - `omitBackground` boolean (optional): Hides the default white background to allow transparency. Not applicable to JPEG images. Defaults to `false`.
    - `scale` `"css"` | `"device"` (optional): `"css"` (the default) captures one pixel per CSS pixel; `"device"` captures one pixel per device pixel, producing larger screenshots on high-DPI devices.
    - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
    - `stylePath` string | `Array<string>` (optional; added in v1.41): Stylesheet file(s) to apply during capture, for example to hide dynamic elements. Styles pierce the Shadow DOM and apply to inner frames.
    - `threshold` number (optional): Acceptable perceived color difference in YIQ space, from `0` (strict) to `1` (lax). Defaults to `0.2`; the default is configurable with `TestConfig.expect`.
    - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveScreenshot(options)**

This function will wait until two consecutive locator screenshots yield the same result, and then compare the last screenshot with the expectation.

The snapshot is stored in the PNG format. To store it in the WebP format instead, pass a snapshot name with the .webp extension.

**Usage**

```typescript
const locator = page.getByRole('button');
await expect(locator).toHaveScreenshot();
```

Practical example: compare an order summary while masking its changing “updated” text and disabling animations:

```html
<article data-testid="order-summary">
  <h2>Order summary</h2>
  <p>Total: $42.00</p>
  <time data-testid="updated-time">Updated just now</time>
</article>
```

```typescript
const orderSummary = page.getByTestId('order-summary');
await expect(orderSummary).toHaveScreenshot({
  animations: 'disabled',
  mask: [page.getByTestId('updated-time')],
});
```

Note that screenshot assertions only work with Playwright test runner.

**Arguments**

- `options` Object (optional)
  - `animations` `"disabled"` | `"allow"` (optional): When `"disabled"` (the default), stops CSS animations, transitions, and Web Animations:
    - Finite animations are fast-forwarded to completion, firing `transitionend`.
    - Infinite animations are canceled to their initial state, then played over after the screenshot.

- `caret` `"hide"` | `"initial"` (optional): `"hide"` (the default) hides the text caret; `"initial"` leaves caret behavior unchanged.

- `mask` `Array<Locator>` (optional): Locators to cover with a pink `#FF00FF` box in the screenshot. Use `maskColor` to customize the color. Masking also applies to invisible elements.

- `maskColor` string (optional; added in v1.35): Mask overlay color in CSS color format. Defaults to pink (`#FF00FF`).

- `maxDiffPixelRatio` number (optional): Maximum acceptable ratio of differing pixels, from `0` to `1`. Its default is configurable with `TestConfig.expect`. `threshold` determines which pixels count as different.
- `maxDiffPixels` number (optional): Maximum acceptable number of differing pixels. Its default is configurable with `TestConfig.expect`. `threshold` determines which pixels count as different.

- `omitBackground` boolean (optional): Hides the default white background to allow transparency. Not applicable to JPEG images. Defaults to `false`.

- `scale` `"css"` | `"device"` (optional): `"css"` (the default) captures one pixel per CSS pixel; `"device"` captures one pixel per device pixel, producing larger screenshots on high-DPI devices.

- `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.

- `stylePath` string | `Array<string>` (optional; added in v1.41): Stylesheet file(s) to apply during capture, for example to hide dynamic elements. Styles pierce the Shadow DOM and apply to inner frames.

- `threshold` number (optional): Acceptable perceived color difference in YIQ space, from `0` (strict) to `1` (lax). Defaults to `0.2`; the default is configurable with `TestConfig.expect`.

- `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**toHaveText**

Ensures the Locator points to an element with the given text. All nested elements will be considered when computing the text content of the element. You can use regular expressions for the value as well.

**Usage**

```typescript
const locator = page.locator('.title');
await expect(locator).toHaveText(/Welcome, Test User/);
await expect(locator).toHaveText(/Welcome, .*/);
```

If you pass an array as an expected value, the expectations are:

- Locator resolves to a list of elements.
- The number of elements equals the number of expected values in the array.
- Elements from the list have text matching expected array values, one by one, in order.

For example, consider the following list:

```html
<ul>
  <li>Text 1</li>
  <li>Text 2</li>
  <li>Text 3</li>
</ul>
```

Let's see how we can use the assertion:

```typescript
// ✓ Has the right items in the right order
await expect(page.locator('ul > li')).toHaveText(['Text 1', 'Text 2', 'Text 3']);

// ✖ Wrong order
await expect(page.locator('ul > li')).toHaveText(['Text 3', 'Text 2', 'Text 1']);

// ✖ Last item does not match
await expect(page.locator('ul > li')).toHaveText(['Text 1', 'Text 2', 'Text']);

// ✖ One <ul> matches, but three expected values were provided
await expect(page.locator('ul')).toHaveText(['Text 1', 'Text 2', 'Text 3']);
```

`page.locator('ul')` passes with this array when it matches three `<ul>` elements whose text matches the expected values in order. For example:

```html
<ul><li>Text 1</li></ul>
<ul><li>Text 2</li></ul>
<ul><li>Text 3</li></ul>
```

```typescript
await expect(page.locator('ul')).toHaveText(['Text 1', 'Text 2', 'Text 3']);
```

**Arguments**

- `expected` string | `RegExp` | `Array<string | RegExp>` (added in v1.18): Expected string, regular expression, or an array of these.
- `options` Object (optional)
  - `ignoreCase` boolean (optional; added in v1.23): Performs a case-insensitive match. Takes precedence over the regular expression's case-sensitivity flag, if specified.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.
  - `useInnerText` boolean (optional; added in v1.18): Uses `element.innerText` instead of `element.textContent` when retrieving the DOM node's text.

  **Returns**
- `Promise<void>`

**toHaveValue**

Ensures the Locator points to an element with the given input value. You can use regular expressions for the value as well.

**Usage**

```typescript
const locator = page.locator('input[type=number]');
await expect(locator).toHaveValue(/[0-9]/);
```

**Arguments**

- `value` string | `RegExp` (added in v1.18): Expected value.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional; added in v1.18): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

  
  **Returns**
- `Promise<void>`

**toHaveValues**

Ensures the Locator points to multi-select/combobox (i.e. a select with the multiple attribute) and the specified values are selected.

**Usage**

For example, given the following element:

```html
<select id="favorite-colors" multiple>
  <option value="R">Red</option>
  <option value="G">Green</option>
  <option value="B">Blue</option>
</select>
```

```typescript
const locator = page.locator('id=favorite-colors');
await locator.selectOption(['R', 'G']);
await expect(locator).toHaveValues([/R/, /G/]);
```

**Arguments**

- `values` `Array<string | RegExp>`: Expected selected option values.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

 **Returns**
- `Promise<void>`

**toMatchAriaSnapshot(expected)**

Asserts that the target element matches the given accessibility snapshot.

**usage**

```typescript
await page.goto('https://demo.playwright.dev/todomvc/');
await expect(page.locator('body')).toMatchAriaSnapshot(`
  - heading "todos"
  - textbox "What needs to be done?"
`);
```

**Arguments**

- `expected` string: Expected ARIA snapshot.
- `options` Object (optional)
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

 **Returns**
- `Promise<void>`

**toMatchAriaSnapshot(options)**

Asserts that the target element matches the given accessibility snapshot.

Snapshot is stored in a separate .aria.yml file in a location configured by expect.toMatchAriaSnapshot.pathTemplate and/or snapshotPathTemplate properties in the configuration file.

**usage**

```typescript
await expect(page.locator('body')).toMatchAriaSnapshot();
await expect(page.locator('body')).toMatchAriaSnapshot({ name: 'body.aria.yml' });
```

**Arguments**

- `options` Object (optional)
  - `name` string (optional): Snapshot name stored in the snapshot folder for this test. Generates sequential names if omitted.
  - `signal` AbortSignal (optional; added in v1.62): Cancels the assertion. If aborted before or during retrying, the assertion fails without further retries.
  - `timeout` number (optional): Time in milliseconds to retry the assertion. Defaults to `timeout` in `TestConfig.expect`.

**Returns**
- `Promise<void>`

**Properties**

**not**

Makes the assertion check for the opposite condition.

**Usage**

For example, this code tests that the Locator doesn't contain text "error":

```typescript
await expect(locator).not.toContainText('error');
```

**Type**

- LocatorAssertions

## Quick comparison: `toContain` vs. `toHave`

| Purpose | Example DOM | `toContain...` example | `toHave...` example |
| --- | --- | --- | --- |
| Text | `<button data-testid="save">Save changes</button>` | `await expect(page.getByTestId('save')).toContainText('Save')` checks whether the full text contains the substring. | `await expect(page.getByTestId('save')).toHaveText('Save changes')` checks the full text (with whitespace normalized). |
| Text arrays | `<ul><li>Draft saved</li><li>Changes published</li><li>Undo available</li></ul>` | `await expect(page.locator('ul > li')).toContainText(['saved', 'Undo'])` matches an ordered subset; extra locator matches are allowed. | `await expect(page.locator('ul > li')).toHaveText(['Draft saved', 'Changes published', 'Undo available'])` requires the same number of elements and exact full-text matches in order. |
| CSS classes | `<button data-testid="save" class="button primary">Save</button>` | `await expect(page.getByTestId('save')).toContainClass('primary')` checks that the class is present; class order is irrelevant and extra classes are allowed. | `await expect(page.getByTestId('save')).toHaveClass('button primary')` checks the full class value, including class order. |
| CSS class arrays | `<div class="cards"><div class="card featured">A</div><div class="card">B</div></div>` | `await expect(page.locator('.cards > .card')).toContainClass(['featured', 'card'])` requires one expected entry per element in order; each entry checks for its classes, allowing extra classes and any class-token order. | `await expect(page.locator('.cards > .card')).toHaveClass(['card featured', 'card'])` requires the same number of elements and matches each full class value in order. |
| Attribute | `<a data-testid="help" href="/help">Help</a>` | — | `await expect(page.getByTestId('help')).toHaveAttribute('href', '/help')` checks the attribute value. |
| Input value | `<input data-testid="email" value="user@example.com">` | — | `await expect(page.getByTestId('email')).toHaveValue('user@example.com')` checks the input value. |

In short, `toContain...` usually checks for a partial match, while `toHave...` usually checks for a specific expected state. Check each assertion's details, especially for array matching.


