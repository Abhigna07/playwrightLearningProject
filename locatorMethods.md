**all:**

When the locator points to a list of elements, this returns an array of locators, pointing to their respective elements.

> [!NOTE]
> `locator.all()` does not wait for elements to match the locator; it immediately returns whatever is present on the page.
>
> When the list of elements changes dynamically, `locator.all()` can produce unpredictable and flaky results.
>
> When the list is stable but loads dynamically, wait for it to finish loading before calling `locator.all()`.

**Usage:**

```typescript
for (const li of await page.getByRole('listitem').all())
  await li.click();
```

**Returns:**

- `Promise<Array<Locator>>`

**allInnerTexts:**

Returns an array of node.textContent values for all matching nodes.

> [!NOTE]
> **Asserting text**
>
> If you need to assert text on the page, prefer `expect(locator).toHaveText()` with the `useInnerText` option to avoid flakiness. See the assertions guide for more details.

**Usage**

```typescript
const texts = await page.getByRole('link').allInnerTexts();
```

**Returns*

- `Promise<Array<string>>`

**allTextContents:**

Returns an array of node.textContent values for all matching nodes.

> [!NOTE]
> **Asserting text**
>
>If you need to assert text on the page, prefer expect(locator).toHaveText() to avoid flakiness. See assertions guide for more details.

**Usage:**

```typescript
const texts = await page.getByRole('link').allTextContents();
```

**Returns:**
- `Promise<Array<string>>`


In JavaScript and TypeScript, both textContent and innerText are used to retrieve or modify the text inside an HTML element.

**However, the main difference is that textContent retrieves all text, whereas innerText retrieves only the rendered (visible) text.**

**Example HTML:**

```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Content Example</title>
</head>
<body>

    <div id="demo">
        Hello
        <span style="display: none">Hidden Text</span>
        <p>Welcome to Playwright</p>
    </div>

</body>
</html>
```
**Using textContent**

```typescript
import { test, expect } from '@playwright/test';

test('textContent vs innerText', async ({ page }) => {

    // Open the HTML file
    await page.goto('file:///C:/Playwright/index.html');

    // Locate the div element
    const locator = page.locator('#demo');

    // Get text using textContent()
    const textContent = await locator.textContent();

    // Get text using innerText()
    const innerText = await locator.innerText();

    console.log('Text Content:', textContent);
    console.log('Inner Text:', innerText);

});

```

**Expected output:**

**Text Content:**

```text
Hello
        Hidden Text
        Welcome to Playwright
```

**Inner Text:**

```text
Hello

Welcome to Playwright
```

**and:**

Creates a locator that matches both this locator and the argument locator.

**Usage:**

The following example finds a button with a specific title.

```typescript
const button = page.getByRole('button').and(page.getByTitle('Subscribe'));
```

**Arguments**

locator Locator#

Additional locator to match.

**Returns**

- `Locator`

**ariaSnapshot:**

Captures the aria snapshot of the given element. Read more about aria snapshots and expect(locator).toMatchAriaSnapshot() for the corresponding assertion.

**Usage**

```typescript
await page.getByRole('link').ariaSnapshot();
```

**Arguments**

- `options` (`Object`, optional)
  - `boxes` (`boolean`, optional; added in v1.60)
    - When true, appends each element's bounding box as `[box=x,y,width,height]` to the snapshot. Coordinates are relative to the viewport, in CSS pixels, as returned by `Element.getBoundingClientRect()`. Defaults to false.
  - `depth` (`number`, optional; added in v1.59)
    - When specified, limits the depth of the snapshot.
  - `mode` (`"ai" | "default"`, optional; added in v1.59)
    - When set to `"ai"`, returns a snapshot optimized for AI consumption. Defaults to `"default"`. See details for more information.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows cancellation using an `AbortSignal`. If the signal is aborted, the operation is aborted and throws an error. Providing a signal does not disable the default timeout, which can be changed using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`; pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). The default can be changed via the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**blur:**
Calls blur on the element.

**Usage**
```typescript
await locator.blur();
await locator.blur(options);
```
**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns:**
- `Promise<void>`

**boundingBox**

This method returns the bounding box of the element matching the locator, or null if the element is not visible. The bounding box is calculated relative to the main frame viewport - which is usually the same as the browser window.

**Usage**

```typescript
const box = await page.getByRole('button').boundingBox();
await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<null | Object>`
  - `x` (`number`): The x-coordinate of the element in pixels.
  - `y` (`number`): The y-coordinate of the element in pixels.
  - `width` (`number`): The element's width in pixels.
  - `height` (`number`): The element's height in pixels.

**Details**

Scrolling affects the returned bounding box, similarly to Element.getBoundingClientRect. That means x and/or y may be negative.

Elements from child frames return the bounding box relative to the main frame, unlike the Element.getBoundingClientRect.

Assuming the page is static, it is safe to use bounding box coordinates to perform input. For example, the following snippet should click the center of the element.

**check**

Ensure that checkbox or radio element is checked.

**Usage**

```typescript
await page.getByRole('checkbox').check();
```

**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - A point relative to the top-left corner of the element's padding box. If not specified, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before performing the action. Defaults to `"auto"`, which scrolls the element into view when necessary, including nested scrollable containers. When set to `"none"`, Playwright does not scroll the element, and the action fails if the element is not already in the viewport. This can verify that an element is reachable without additional scrolling.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - When set, performs only the actionability checks and skips the action. Defaults to `false`. Useful for waiting until the element is ready.

**Returns**

- `Promise<void>`

**Details**

Performs the following steps:

- Verifies that the element is a checkbox or radio input; otherwise, it throws. If the element is already checked, the method returns immediately.
- Waits for the element's actionability checks unless the `force` option is set.
- Scrolls the element into view if needed.
- Uses `page.mouse` to click the center of the element.
- Verifies that the element is now checked; otherwise, it throws.
- Throws if the element is detached from the DOM during the action.
- Throws a `TimeoutError` if all steps do not complete within the specified timeout. Passing a timeout of `0` disables the timeout.

**clear**
Clear the input field.

**Usage**

```typescript
await page.getByRole('textbox').clear();
```
**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**Details**

- Waits for actionability checks, focuses the element, clears it, and triggers an input event.
- Throws if the target is not an `<input>`, `<textarea>`, or `[contenteditable]` element. If the element is inside a `<label>` with an associated control, the control is cleared instead.

**click**

Click an element.

**Usage**

Click a button:

```typescript
await page.getByRole('button').click();
```

Shift-right-click at a specific position on a canvas:

```typescript
await page.locator('canvas').click({
  button: 'right',
  modifiers: ['Shift'],
  position: { x: 23, y: 32 },
});
```

**Arguments**

- `options` (`Object`, optional)
  - `button` (`"left" | "right" | "middle"`, optional)
    - Mouse button to use. Defaults to `"left"`.
  - `clickCount` (`number`, optional)
    - Defaults to `1`. See `UIEvent.detail`.
  - `delay` (`number`, optional)
    - Time between `mousedown` and `mouseup` in milliseconds. Defaults to `0`.
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `modifiers` (`Array<"Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift">`, optional)
    - Modifier keys to press. Ensures that only these modifiers are pressed during the operation, then restores the current modifiers. If not specified, currently pressed modifiers are used. `"ControlOrMeta"` resolves to `"Control"` on Windows and Linux, and to `"Meta"` on macOS.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option will default to `true` in the future. Actions that initiate navigations wait for them to happen and for pages to start loading. Set this flag to opt out of waiting, such as when navigating to inaccessible pages. Defaults to `false`.
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - A point relative to the top-left corner of the element's padding box. If omitted, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before the action. Defaults to `"auto"`, which scrolls when necessary, including nested scrollable containers. With `"none"`, Playwright does not scroll, and the action fails if the element is outside the viewport.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `steps` (`number`, optional; added in v1.57)
    - Defaults to `1`. Sends interpolated `mousemove` events between Playwright's current cursor position and the destination. When set to `1`, emits a single `mousemove` event at the destination.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - Performs only actionability checks and skips the action. Defaults to `false`. Keyboard modifiers are still pressed so elements visible only with those keys can be tested.

**Returns**
- `Promise<void>`

**Details**

This method clicks the element by performing the following steps:

- Waits for actionability checks on the element unless the `force` option is set.
- Scrolls the element into view if needed.
- Uses `page.mouse` to click the center of the element or the specified position.
- Waits for initiated navigations to succeed or fail unless the `noWaitAfter` option is set.
- Throws if the element is detached from the DOM during the action.
- Throws a `TimeoutError` if the steps do not complete within the specified timeout. Passing `0` disables the timeout.

**contentFrame**

Returns a FrameLocator object pointing to the same iframe as this locator.

Useful when you have a Locator object obtained somewhere, and later on would like to interact with the content inside the frame.

For a reverse operation, use frameLocator.owner().

**Usage**

```typescript
const locator = page.locator('iframe[name="embedded"]');
// ...
const frameLocator = locator.contentFrame();
await frameLocator.getByRole('button').click();
```
**Returns**
- `FrameLocator`

**count**

Returns the number of elements matching the locator.

> [!NOTE]
> **Asserting count**
>
> To assert the number of elements on the page, prefer `expect(locator).toHaveCount()` to avoid flakiness. See the assertions guide for more details.

**Usage**

```typescript
const count = await page.getByRole('listitem').count();
```

**Returns**
- `Promise<number>`

**dblclick**

Double-click an element.

**Usage**

```typescript
await locator.dblclick();
await locator.dblclick(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `button` (`"left" | "right" | "middle"`, optional)
    - Mouse button to use. Defaults to `"left"`.
  - `delay` (`number`, optional)
    - Time between `mousedown` and `mouseup` in milliseconds. Defaults to `0`.
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `modifiers` (`Array<"Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift">`, optional)
    - Modifier keys to press. Ensures that only these modifiers are pressed during the operation, then restores the current modifiers. If not specified, currently pressed modifiers are used. `"ControlOrMeta"` resolves to `"Control"` on Windows and Linux, and to `"Meta"` on macOS.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - A point relative to the top-left corner of the element's padding box. If omitted, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before the action. Defaults to `"auto"`, which scrolls when necessary, including nested scrollable containers. With `"none"`, Playwright does not scroll, and the action fails if the element is outside the viewport.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `steps` (`number`, optional; added in v1.57)
    - Defaults to `1`. Sends interpolated `mousemove` events between Playwright's current cursor position and the destination. When set to `1`, emits a single `mousemove` event at the destination.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - Performs only actionability checks and skips the action. Defaults to `false`. Keyboard modifiers are still pressed so elements visible only with those keys can be tested.

**Returns**
- `Promise<void>`

**Details**

This method double clicks the element by performing the following steps:

- Waits for actionability checks on the element unless the `force` option is set.
- Scrolls the element into view if needed.
- Uses `page.mouse` to double-click the center of the element or the specified position.
- Throws if the element is detached from the DOM during the action.
- Throws a `TimeoutError` if the steps do not complete within the specified timeout. Passing `0` disables the timeout.

> [!NOTE]
> `element.dblclick()` dispatches two `click` events and one `dblclick` event.

**describe**

Describes the locator, description is used in the trace viewer and reports. Returns the locator pointing to the same element.

**Usage**

```typescript
const button = page.getByTestId('btn-sub').describe('Subscribe button');
await button.click();
```

**Arguments**
- `description` (`string`): Description for the locator.
**Returns**
- `Locator`

**description**
Returns locator description previously set with locator.describe(). Returns null if no custom description has been set. Prefer locator.toString() for a human-readable representation, as it uses the description when available.

**Usage**

```typescript
const button = page.getByRole('button').describe('Subscribe button');
console.log(button.description()); // "Subscribe button"

const input = page.getByRole('textbox');
console.log(input.description()); // null
```
**Returns**
- `null | string`

*dispatchEvent:*
Programmatically dispatch an event on the matching element

**Usage**

```typescript
await locator.dispatchEvent('click');
```

**Arguments**

- `type` (`string`): DOM event type, such as `"click"` or `"dragstart"`.
- `eventInit` (`EvaluationArgument`, optional): Event-specific initialization properties.
- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**Details**

- Dispatches the `click` event on the element regardless of its visibility, equivalent to calling `element.click()`.
- Creates an event based on the given type, initializes it with `eventInit` properties, and dispatches it on the element. Events are composed, cancelable, and bubble by default.
- Because `eventInit` is event-specific, refer to the events documentation for the available initialization properties.

DeviceMotionEvent
DeviceOrientationEvent
DragEvent
Event
FocusEvent
KeyboardEvent
MouseEvent
PointerEvent
TouchEvent
WheelEvent

You can also specify JSHandle as the property value if you want live objects to be passed into the event:


```typescript
const dataTransfer = await page.evaluateHandle(() => new DataTransfer());
await locator.dispatchEvent('dragstart', { dataTransfer });
```
**dragTo**

Drag the source element towards the target element and drop it.

**Usage**

```typescript
const source = page.locator('#source');
const target = page.locator('#target');

await source.dragTo(target);
// or specify exact positions relative to the top-left corners of the elements:
await source.dragTo(target, {
  sourcePosition: { x: 34, y: 7 },
  targetPosition: { x: 10, y: 20 },
});
```

**Arguments**

- `target` (`Locator`): Locator of the element to drag to.
- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before the action. Defaults to `"auto"`, which scrolls when necessary, including nested scrollable containers. With `"none"`, Playwright does not scroll, and the action fails if the element is outside the viewport.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `sourcePosition` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - Point on the source element, relative to the top-left of its padding box. If omitted, Playwright uses a visible point.
  - `steps` (`number`, optional; added in v1.57)
    - Defaults to `1`. Sends interpolated `mousemove` events between the drag's `mousedown` and `mouseup`. When set to `1`, emits a single `mousemove` at the destination.
  - `targetPosition` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - Drop point on the target element, relative to the top-left of its padding box. If omitted, Playwright uses a visible point.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - Performs only actionability checks and skips the action. Defaults to `false`. Useful for waiting until the element is ready.

**Returns**
- `Promise<void>`

**Details**

This method drags the locator to another target locator or target position. It will first move to the source element, perform a mousedown, then move to the target element or position and perform a mouseup.

**drop**

Simulate an external drag-and-drop of files or clipboard-like data onto this locator.

**Usage**

Drop a file buffer onto an upload area:

```typescript
await page.locator('#dropzone').drop({
  files: { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') },
});
```

Drop plain text and a URL together:

```typescript
await page.locator('#dropzone').drop({
  data: {
    'text/plain': 'hello world',
    'text/uri-list': 'https://example.com',
  },
});
```
**Arguments**

- `payload` (`Object`)
  - `files` (`string | Array<string> | Object | Array<Object>`, optional)
    - Provide file paths, in-memory buffers, or file objects:
      - `name` (`string`): File name.
      - `mimeType` (`string`): File type.
      - `buffer` (`Buffer`): File content.
  - `data` (`Object<string, string>`, optional): Data to drop onto the target as a MIME-type-to-string map, such as `text/plain`, `text/html`, or `text/uri-list`.
  - Provide `files`, `data`, or both.
- `options` (`Object`, optional)
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - Point relative to the top-left corner of the element's padding box. If omitted, Playwright uses a visible point of the element.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted, causing it to throw an error. Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to 0 (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**Details**

Dispatches the native dragenter, dragover, and drop events at the center of the target element with a synthetic [DataTransfer] carrying the provided files and/or data entries. Works cross-browser by constructing the [DataTransfer] in the page context.

If the target element's dragover listener does not call preventDefault(), the target is considered to have rejected the drop: Playwright dispatches dragleave and this method throws.

**evaluate**

Execute JavaScript code in the page, taking the matching element as an argument.

**Usage**

Passing argument to pageFunction:

```typescript
const result = await page.getByTestId('myId').evaluate((element, [x, y]) => {
  return element.textContent + ' ' + x * y;
}, [7, 8]);
console.log(result); // prints "myId text 56"
```

**Arguments**

- `pageFunction` (`function | string`)
  - Function to be evaluated in the page context.
- `arg` (`EvaluationArgument`, optional)
  - Optional argument to pass to `pageFunction`.
- `options` (`Object`, optional)
  - `exposeFunctions` (`boolean`, optional; added in v1.62)
    - When set to `true`, functions passed inside `arg` are exposed in the page and can be called from the page function. Calling one returns a `Promise` of its result.
    - Under the hood, each function is exposed via `page.exposeFunction()`, so it is technically accessible from all frames of the page.
    - Exposed functions are cleared upon the top-level navigation.
    - Defaults to `false`, in which case functions are not serializable and passing one throws an error.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation. If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds to wait for the locator before evaluating.
    - After the locator is resolved, evaluation itself is not limited by the timeout.
    - Defaults to `0` (no timeout).

**Returns**
- `Promise<serializable>`

**Details**

- Returns the return value of `pageFunction`, called with the matching element as the first argument and `arg` as the second argument.
- If `pageFunction` returns a `Promise`, this method waits for it to resolve and returns its value.
- If `pageFunction` throws or rejects, this method throws.

**evaluateAll**

Execute JavaScript code in the page, taking all matching elements as an argument.

**Usage**

```typescript
const locator = page.locator('div');
const moreThanTen = await locator.evaluateAll((divs, min) => divs.length > min, 10);
```

**Arguments**

- `pageFunction` (`function | string`)
  - Function to be evaluated in the page context.
- `arg` (`EvaluationArgument`, optional)
  - Optional argument to pass to `pageFunction`.

**Returns**
- `Promise<serializable>`

**Details**

- Returns the return value of `pageFunction`, called with an array of all matching elements as the first argument and `arg` as the second argument.
- If `pageFunction` returns a `Promise`, this method waits for it to resolve and returns its value.
- If `pageFunction` throws or rejects, this method throws.

**evaluateHandle**
Execute JavaScript code in the page, taking the matching element as an argument, and return a JSHandle with the result.

**Usage**


```typescript
await locator.evaluateHandle(pageFunction);
await locator.evaluateHandle(pageFunction, arg, options);
```

**Arguments**

- `pageFunction` (`function | string`)
  - Function to be evaluated in the page context.
- `arg` (`EvaluationArgument`, optional)
  - Optional argument to pass to `pageFunction`.
- `options` (`Object`, optional)
  - `exposeFunctions` (`boolean`, optional; added in v1.62)
    - When set to `true`, functions passed inside `arg` are exposed in the page and can be called from the page function. Calling one returns a `Promise` of its result.
    - Under the hood, each function is exposed via `page.exposeFunction()`, so it is technically accessible from all frames of the page.
    - Exposed functions are cleared upon the top-level navigation.
    - Defaults to `false`, in which case functions are not serializable and passing one throws an error.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation. If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change it with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds to wait for the locator before evaluating.
    - After the locator is resolved, evaluation itself is not limited by the timeout.
    - Defaults to `0` (no timeout).

**Returns**
- `Promise<JSHandle>`

**Details**

- Returns the value of `pageFunction` as a `JSHandle`. The function is called with the matching element as the first argument and `arg` as the second argument.
- The only difference between `locator.evaluate()` and `locator.evaluateHandle()` is that `locator.evaluateHandle()` returns a `JSHandle`.
- If `pageFunction` returns a `Promise`, this method waits for it to resolve and returns its value.
- If `pageFunction` throws or rejects, this method throws.
- See [`page.evaluateHandle()`](https://playwright.dev/docs/api/class-page#page-evaluate-handle) for more details.

**fill**

Set a value to the input field.

**Usage**

```typescript
await page.getByRole('textbox').fill('example value');
```
**Arguments**

- `value` (`string`)
  - Value to set for the `<input>`, `<textarea>`, or `[contenteditable]` element.
- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks.
    - Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional)
    - Deprecated.
    - This option has no effect.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change it with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`
**Details**

- Waits for actionability checks, focuses the element, fills it, and triggers an input event after filling.
- Pass an empty string to clear the input field.
- Throws an error if the target is not an `<input>`, `<textarea>`, or `[contenteditable]` element.
- If the element is inside a `<label>` that has an associated control, this method fills the associated control instead.
- To send fine-grained keyboard events, use `locator.pressSequentially()`.

**Filter**
This method narrows existing locator according to the options, for example filters by text. It can be chained to filter multiple times.

**Usage**

```typescript
const rowLocator = page.locator('tr');
// ...
await rowLocator
    .filter({ hasText: 'text in column 1' })
    .filter({ has: page.getByRole('button', { name: 'column 2 button' }) })
    .screenshot();
```

**Arguments**

- `options` (`Object`, optional)
  - `has` (`Locator`, optional)
    - Narrows results to elements containing a match for this relative locator.
    - Example: `article` that has `text=Playwright` matches `<article><div>Playwright</div></article>`.
    - The inner locator is relative to the outer locator and is queried starting from the outer match, not the document root.
    - Example: to find content that has `div` in `<article><content><div>Playwright</div></content></article>`, the inner locator must remain relative to the matched `<article>`.
    - Looking for content that has `article div` will fail because the inner locator cannot use elements outside the outer match.
    - The outer and inner locators must belong to the same frame.
    - The inner locator must not contain `FrameLocator`.
  - `hasNot` (`Locator`, optional; added in v1.33)
    - Matches elements that do not contain an element matching the inner locator.
    - The inner locator is queried against the outer element.
    - Example: `article` that does not have `div` matches `<article><span>Playwright</span></article>`.
    - The outer and inner locators must belong to the same frame.
    - The inner locator must not contain `FrameLocator`.
  - `hasNotText` (`string | RegExp`, optional; added in v1.33)
    - Matches elements that do not contain the specified text anywhere inside, including in child or descendant elements.
    - When passed a string, matching is case-insensitive and uses a substring search.
  - `hasText` (`string | RegExp`, optional)
    - Matches elements containing the specified text anywhere inside, including in child or descendant elements.
    - When passed a string, matching is case-insensitive and uses a substring search.
    - Example: `"Playwright"` matches `<article><div>Playwright</div></article>`.
  - `visible` (`boolean`, optional; added in v1.51)
    - Matches only visible or invisible elements.
    - Prefer the `locator.visible()` shortcut when matching only visible elements.

**Returns**
- `Locator`

**first**
Returns locator to the first matching element.

**Usage**

```typescript
locator.first();
```

**Returns**
- `Locator`

**focus**

Calls focus on the matching element.

**Usage**

```typescript
await locator.focus();
await locator.focus(options);
```

**Arguments**
- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**frameLocator**

When working with iframes, you can create a frame locator that will enter the iframe and allow locating elements in that iframe:

**Usage**

```typescript
const locator = page.frameLocator('iframe').getByText('Submit');
await locator.click();
```

**Arguments**

- `selector` (`string`)
  - A selector to use when resolving the DOM element.

**Returns**
- `FrameLocator`

**getAttribute**

Returns the matching element's attribute value

Asserting attributes

> [!NOTE]
> If you need to assert an element's attribute, prefer `expect(locator).toHaveAttribute()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
await locator.getAttribute(name);
await locator.getAttribute(name, options);
```

**Arguments**

- `name` (`string`)
  - Attribute name to get the value for.
- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**
- `Promise<null | string>`

**hideHighlight**

Hides the element highlight previously added by locator.highlight().

**Usage**

```typescript
await locator.hideHighlight();
```

**Returns**
- `Promise<void>`

**highlight**

Highlight the corresponding element(s) on the screen. Useful for debugging, don't commit the code that uses locator.highlight().

**Usage**

```typescript
await locator.highlight();
await locator.highlight(options);
```

**Arguments**

options Object (optional)
style string | Object<string, string | number> (optional) Added in: v1.60#

Inline CSS applied to the highlight overlay, e.g.

```typescript
await locator.highlight({ style: 'outline: 2px dashed red' });
await locator.highlight({ style: { color: 'red' } });
```
**Returns**
- `Promise<Disposable>`

**hover**

Hover over the matching element.

**Usage**

```typescript
await page.getByRole('link').hover();
```

**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks.
    - Defaults to `false`.
  - `modifiers` (`Array<"Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift">`, optional)
    - Modifier keys to press during the operation.
    - Only these modifiers are pressed, and the previous modifier state is restored afterward.
    - If omitted, currently pressed modifiers are used.
    - `ControlOrMeta` resolves to `Control` on Windows and Linux and to `Meta` on macOS.
  - `noWaitAfter` (`boolean`, optional; added in v1.28)
    - Deprecated.
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - Point relative to the top-left corner of the element's padding box.
    - If omitted, a visible point on the element is used.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before the action.
    - Defaults to `"auto"`, including scrolling nested scrollable containers when necessary.
    - With `"none"`, Playwright does not scroll the element and fails if the element is not already in the viewport.
    - Useful for checking whether an element is reachable without additional scrolling.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - When set, performs only actionability checks and skips the action.
    - Defaults to `false`.
    - Useful for waiting until an element is ready without performing the hover.
    - Keyboard modifiers are pressed regardless of `trial`, allowing testing of elements that appear only when a modifier key is pressed.
**Returns**
- `Promise<void>`

**Details**

This method hovers over the element by performing the following steps:

- Wait for actionability checks on the element, unless the `force` option is set.
- Scroll the element into view if needed.
- Use `page.mouse` to hover over the center of the element or the specified position.
- If the element is detached from the DOM at any point during the action, this method throws an error.
- If all steps do not finish within the specified timeout, this method throws a `TimeoutError`.
- Passing a timeout of `0` disables the timeout.

**innerHTML**

Returns the element.innerHTML.

The innerHTML() method in Playwright retrieves the HTML content inside an element, including its child HTML tags.

**Usage**

```typescript
await locator.innerHTML();
await locator.innerHTML(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<string>`

**innerText**

Returns the element.innerText.

Asserting text

> [!NOTE]
> If you need to assert text on the page, prefer `expect(locator).toHaveText()` with the `useInnerText` option to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
await locator.innerText();
await locator.innerText(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<string>`

**inputValue**

Returns the value for the matching `<input>`, `<textarea>`, or `<select>` element.

**Asserting value**

> [!NOTE]
> If you need to assert an input value, prefer `expect(locator).toHaveValue()` to avoid flakiness.
> See the assertions guide for more details.

**Usage:**

```typescript
const value = await page.getByRole('textbox').inputValue();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<string>`

**Details**

- Throws for elements that are not an `<input>`, `<textarea>`, or `<select>`.
- If the element is inside a `<label>` that has an associated control, returns the value of the associated control.

**isChecked**

Returns whether the element is checked.

- Throws if the element is not a checkbox or radio input.

Asserting checked state

> [!NOTE]
> If you need to assert that a checkbox is checked, prefer `expect(locator).toBeChecked()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const checked = await page.getByRole('checkbox').isChecked();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<boolean>`

**isDisabled**

Returns whether the element is disabled, the opposite of enabled.

Asserting disabled state

> [!NOTE]
> If you need to assert that an element is disabled, prefer `expect(locator).toBeDisabled()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const disabled = await page.getByRole('button').isDisabled();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns:**

- `Promise<boolean>`

**isEditable**

Returns whether the element is editable.

- Throws if the target is not an `<input>`, `<textarea>`, `<select>`, or `[contenteditable]` element.
- Throws if the element does not have a role that allows `[aria-readonly]`.

Asserting editable state

> [!NOTE]
> If you need to assert that an element is editable, prefer `expect(locator).toBeEditable()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const editable = await page.getByRole('textbox').isEditable();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<boolean>`

**isEnabled**

Returns whether the element is enabled.

Asserting enabled state

> [!NOTE]
> If you need to assert that an element is enabled, prefer `expect(locator).toBeEnabled()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const enabled = await page.getByRole('button').isEnabled();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Allows you to cancel the operation using an `AbortSignal`.
    - If the signal is aborted, the operation is aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds.
    - Defaults to `0` (no timeout).
    - The default can be changed with the `actionTimeout` config option or by using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.

**Returns**

- `Promise<boolean>`

**isHidden**

Returns whether the element is hidden, the opposite of visible.

Asserting visibility

> [!NOTE]
> If you need to assert that an element is hidden, prefer `expect(locator).toBeHidden()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const hidden = await page.getByRole('button').isHidden();
```

**Arguments**

- `options` (`Object`, optional)
  - `timeout` (`number`, optional)
    - Deprecated.
    - This option is ignored.
    - `locator.isHidden()` does not wait for the element to become hidden and returns immediately.

**Returns**

- `Promise<boolean>`

**isVisible**

Returns whether the element is visible.

Asserting visibility

> [!NOTE]
> If you need to assert that an element is visible, prefer `expect(locator).toBeVisible()` to avoid flakiness.
> See the assertions guide for more details.

**Usage**

```typescript
const visible = await page.getByRole('button').isVisible();
```

**Arguments**

- `options` (`Object`, optional)
  - `timeout` (`number`, optional)
    - Deprecated.
    - This option is ignored.
    - `locator.isVisible()` does not wait for the element to become visible and returns immediately.

**Returns**

- `Promise<boolean>`

**last**

Returns locator to the last matching element.

**Usage**

```typescript
const banana = page.getByRole('listitem').last();
```

**Returns**
- `Locator`

**locator**
The method finds an element matching the specified selector in the locator's subtree. It also accepts filter options, similar to locator.filter() method.

**Usage**

```typescript
locator.locator(selectorOrLocator);
locator.locator(selectorOrLocator, options);

```

**Arguments**

- `selectorOrLocator` (`string | Locator`)
  - A selector or locator to use when resolving the DOM element.
- `options` (`Object`, optional)
  - `has` (`Locator`, optional)
    - Narrows results to elements containing a match for this relative locator.
    - Example: `article` that has `text=Playwright` matches `<article><div>Playwright</div></article>`.
    - The inner locator must be relative to the outer locator and is queried starting from the outer match, not the document root.
    - Example: to find content that has `div` in `<article><content><div>Playwright</div></content></article>`, the inner locator must remain relative to the outer `<article>`.
    - Looking for content that has `article div` will fail because the inner locator cannot use elements outside the outer match.
    - The outer and inner locators must belong to the same frame.
    - The inner locator must not contain `FrameLocator`.
  - `hasNot` (`Locator`, optional; added in v1.33)
    - Matches elements that do not contain an element matching the inner locator.
    - The inner locator is queried against the outer element.
    - Example: `article` that does not have `div` matches `<article><span>Playwright</span></article>`.
    - The outer and inner locators must belong to the same frame.
    - The inner locator must not contain `FrameLocator`.
  - `hasNotText` (`string | RegExp`, optional; added in v1.33)
    - Matches elements that do not contain the specified text anywhere inside, including in child or descendant elements.
    - When passed a string, matching is case-insensitive and uses a substring search.
  - `hasText` (`string | RegExp`, optional)
    - Matches elements containing the specified text anywhere inside, including in child or descendant elements.
    - When passed a string, matching is case-insensitive and uses a substring search.
    - Example: `"Playwright"` matches `<article><div>Playwright</div></article>`.

**Returns**
- `Locator`

**normalize**

Returns a new locator that uses best practices for referencing the matched element, prioritizing test ids, aria roles, and other user-facing attributes over CSS selectors. This is useful for converting implementation-detail selectors into more resilient, human-readable locators.

**Usage**

An agent can pick an element by its ref from an page.ariaSnapshot() taken in the "ai" mode. Refs only work for the latest snapshot. Normalize the ref locator and convert it to a string to get resilient locator code in your language, the same way codegen does.

Consider the following aria snapshot.

```typescript
- button "Submit" [ref=e2]
```

You can turn the ref into locator code:

```typescript
const normalized = await page.getByRef('e2').normalize();
console.log(normalized.toString());
// getByRole('button', { name: 'Submit' })
```

**Returns**
- `Promise<Locator>`

**nth**

Returns locator to the n-th matching element. It's zero based, nth(0) selects the first element.


**Usage**

```typescript
const banana = page.getByRole('listitem').nth(2);
```
**Arguments**
- `index` (`number`)
  - Zero-based index of the matching element.

Returns:
- `Locator`

**or**

Creates a locator matching all elements that match one or both of the two locators.

Note that when both locators match something, the resulting locator will have multiple matches, potentially causing a locator strictness violation.

**Usage**

Consider a scenario where you'd like to click on a "New email" button, but sometimes a security settings dialog shows up instead. In this case, you can wait for either a "New email" button, or a dialog and act accordingly.

> [!NOTE]
> If both the "New email" button and security dialog appear on screen, the "or" locator will match both elements and may cause a strict mode violation.
> In this case, use `locator.first()` to match only one element.


```typescript
const newEmail = page.getByRole('button', { name: 'New' });
const dialog = page.getByText('Confirm security settings');
await expect(newEmail.or(dialog).first()).toBeVisible();
if (await dialog.isVisible())
  await page.getByRole('button', { name: 'Dismiss' }).click();
await newEmail.click();
```

**Arguments**

- `locator` (`Locator`)
  - Alternative locator to match.

**Returns:**
- `Locator`

**page**

A page this locator belongs to.

**Usage**

```typescript
locator.page();
```

**Returns**
- `Page`

**press**

Focuses the matching element and presses a combination of the keys.

**Usage**

```typescript
await page.getByRole('textbox').press('Backspace');
```
**Arguments**

- `key` (`string`)
  - Name of the key to press or a character to generate, such as `ArrowLeft` or `a`.
  - Key combinations can use `+`, for example `Control+A`.
- `options` (`Object`, optional)
  - `delay` (`number`, optional)
    - Time to wait between `keydown` and `keyup` in milliseconds. Defaults to `0`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option will default to `true` in the future.
    - Opts out of waiting for navigation actions to complete and for the page to start loading. Use only for exceptional cases such as navigating to inaccessible pages. Defaults to `false`.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<void>`

**Details**

- Focuses the element, then uses `keyboard.down()` and `keyboard.up()`.
- `key` accepts the intended `KeyboardEvent.key` value or a single character to generate text.
- Common key names include:
  - `F1` to `F12`
  - `Digit0` to `Digit9`
  - `KeyA` to `KeyZ`
  - `Backquote`, `Minus`, `Equal`, `Backslash`, `Backspace`, `Tab`, and `Delete`
  - `Escape`, `ArrowDown`, `End`, `Enter`, `Home`, `Insert`, `PageDown`, `PageUp`, `ArrowRight`, and `ArrowUp`
- The following modifiers are supported:
  - `Shift`
  - `Control`
  - `Alt`
  - `Meta`
  - `ShiftLeft`
  - `ControlOrMeta`
- `ControlOrMeta` resolves to `Control` on Windows and Linux, and to `Meta` on macOS.
- Holding `Shift` types the uppercase text corresponding to the key.
- A single-character key is case-sensitive. For example, `a` and `A` generate different text.
- Key combinations are supported, such as `Control+o`, `Control++`, and `Control+Shift+T`.
- When a modifier is specified, it is held while the subsequent key is pressed.

In Playwright, fill() is used to enter text into an input field, whereas press() is used to simulate pressing a keyboard key.

### Difference between `fill()` and `press()`

| Feature | `fill()` | `press()` |
| --- | --- | --- |
| Purpose | Enter text | Press a keyboard key |
| Clears existing text | Yes | No, unless using a shortcut |
| Simulates individual key presses | No | Yes, for the specified key |
| Common usage | Username, password, search input | Enter, Tab, Escape, Backspace |
| Example | `fill("Hello")` | `press("Enter")` |

**pressSequentially**

> [!NOTE]
> In most cases, use `locator.fill()` instead. Use `locator.pressSequentially()` only when the page has special keyboard handling that requires pressing keys one by one.

Focuses the element, and then sends a keydown, keypress/input, and keyup event for each character in the text.

To press a special key, like Control or ArrowDown, use locator.press().

**Usage**

```typescript
await locator.pressSequentially('Hello'); // Types instantly
await locator.pressSequentially('World', { delay: 100 }); // Types slower, like a user
```
An example of typing into a text field and then submitting the form:

```typescript
const locator = page.getByLabel('Password');
await locator.pressSequentially('my password');
await locator.press('Enter');
```

**Arguments**

- `text` (`string`)
  - String of characters to sequentially press into a focused element.
- `options` (`Object`, optional)
  - `delay` (`number`, optional)
    - Time to wait between key presses in milliseconds. Defaults to `0`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<void>`

**screenshot**

Take a screenshot of the element matching the locator.

**Usage**

```typescript
await page.getByRole('link').screenshot();
```

Disable animations and save screenshot to a file:

```typescript
await page.getByRole('link').screenshot({ animations: 'disabled', path: 'link.png' });
```

**Arguments**

- `options` (`Object`, optional)
  - `animations` (`"disabled" | "allow"`, optional)
    - When set to `"disabled"`, stops CSS animations, CSS transitions, and Web Animations.
    - Finite animations are fast-forwarded to completion, firing the `transitionend` event.
    - Infinite animations are canceled to their initial state, then resume after the screenshot.
    - Defaults to `"allow"`, which leaves animations untouched.
  - `caret` (`"hide" | "initial"`, optional)
    - `"hide"` hides the text caret; `"initial"` leaves its behavior unchanged.
    - Defaults to `"hide"`.
  - `mask` (`Array<Locator>`, optional)
    - Specifies locators to mask in the screenshot with a colored overlay covering each element's bounding box.
    - Invisible matching elements are also masked.
  - `maskColor` (`string`, optional; added in v1.35)
    - Sets the overlay color in CSS color format. Defaults to pink (`#FF00FF`).
  - `omitBackground` (`boolean`, optional)
    - Hides the default white background to allow transparency. Does not apply to JPEG images. Defaults to `false`.
  - `path` (`string`, optional)
    - File path for saving the image. The file extension determines the screenshot type.
    - Relative paths are resolved from the current working directory.
    - If omitted, the screenshot is not saved to disk.
  - `quality` (`number`, optional)
    - Image quality from `0` to `100`. Does not apply to PNG.
    - JPEG defaults to `80`; WebP defaults to `100` (lossless). Lower WebP values use lossy compression.
  - `scale` (`"css" | "device"`, optional)
    - `"css"` uses one pixel per CSS pixel, producing smaller screenshots on high-DPI devices.
    - `"device"` uses one pixel per device pixel and may produce larger screenshots.
    - Defaults to `"device"`.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `style` (`string`, optional; added in v1.41)
    - Stylesheet text applied while taking the screenshot. Can hide dynamic elements or adjust styles to make screenshots repeatable.
    - Pierces the Shadow DOM and applies to inner frames.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout). Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `type` (`"png" | "jpeg" | "webp"`, optional)
    - Screenshot image type. Defaults to `"png"`.

**Returns**

- `Promise<Buffer>`

**Details**

- Captures a screenshot clipped to the size and position of the matched element.
- Content covered by other elements will not be visible in the screenshot.
- For scrollable containers, only the currently scrolled content is captured.
- Waits for actionability checks, then scrolls the element into view before capturing.
- Throws an error if the element is detached from the DOM.
- Returns a buffer containing the captured screenshot.

**scrollIntoViewIfNeeded**

This method waits for actionability checks, then tries to scroll element into view, unless it is completely visible as defined by IntersectionObserver's ratio

See scrolling for alternative ways to scroll.

**Usage**

```typescript
await locator.scrollIntoViewIfNeeded();
await locator.scrollIntoViewIfNeeded(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<void>`

**selectOption**

Selects one or more options in a `<select>` element.

**Usage**

```typescript
<select multiple>
  <option value="red">Red</option>
  <option value="green">Green</option>
  <option value="blue">Blue</option>
</select>
```

```typescript
// single selection matching the value or label
await element.selectOption('blue');

// single selection matching the label
await element.selectOption({ label: 'Blue' });

// multiple selection for red, green and blue options
await element.selectOption(['red', 'green', 'blue']);
```

**Arguments**

- `values` (`null | string | ElementHandle | Array<string> | Object | Array<ElementHandle> | Array<Object>`)
  - A value or array of values used to select the matching option(s).
  - If the `<select>` has the `multiple` attribute, all matching options are selected; otherwise, only the first matching option is selected.
  - String values match either option values or labels.
  - An option descriptor matches when all of its specified properties match.
  - For an option descriptor object, use one of these properties:
    - `value` (`string`, optional): matches the option's `value`.
    - `label` (`string`, optional): matches the option's label.
    - `index` (`number`, optional): matches the option at the specified zero-based index.
- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<Array<string>>`

**Details**

- Waits for actionability checks.
- Waits until all specified options are present in the `<select>` element, then selects them.
- Throws an error if the target is not a `<select>` element.
- If the locator is inside a `<label>` with an associated control, uses that control instead.
- Returns the array of option values successfully selected.
- Triggers `change` and `input` events after all specified options are selected.

To use `selectOption({ label: '...' })` in Playwright, the DOM should contain a `<select>` element with `<option>` elements.
The `label` property refers to the visible text of an `<option>` element, not an HTML `<label>` element.

In Playwright, `selectOption({ value: '...' })` selects an option by matching the `value` attribute of the HTML `<option>` element.

**selectText**

This method waits for actionability checks, then focuses the element and selects all its text content.

If the element is inside the <label> element that has an associated control, focuses and selects text in the control instead.

**Usage**

```typescript
await locator.selectText();
await locator.selectText(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**setChecked**

Set the state of a checkbox or a radio element.

**Usage**

```typescript
await page.getByRole('checkbox').setChecked(true);
```

**Arguments**

- `checked` (`boolean`)
  - Whether to check or uncheck the checkbox.
- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`): horizontal coordinate relative to the element's padding-box top-left corner.
    - `y` (`number`): vertical coordinate relative to the element's padding-box top-left corner.
    - If omitted, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view. Defaults to `"auto"`, which scrolls when needed, including within nested scrollable containers.
    - `"none"` prevents scrolling and causes the action to fail if the element is not already in the viewport. Use this to check whether the element is reachable without scrolling.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - Performs only actionability checks and skips the action. Defaults to `false`. Useful for waiting until the element is ready.

**Returns**

- `Promise<void>`

**Details**

This method checks or unchecks an element by performing the following steps:

- Verifies that the matched element is a checkbox or radio input; otherwise, throws an error.
- Returns immediately if the element already has the requested checked state.
- Waits for actionability checks unless `force` is set. Retries the action if the element detaches during these checks.
- Scrolls the element into view if needed.
- Uses `page.mouse` to click the center of the element.
- Verifies that the element is now checked or unchecked as requested; otherwise, throws an error.
- Throws a `TimeoutError` if the steps do not complete within the specified timeout. Passing `timeout: 0` disables the timeout.

**setInputFiles**

Upload file or multiple files into <input type=file>. For inputs with a [webkitdirectory] attribute, only a single directory path is supported.

**Usage**

```typescript
// Select one file
await page.getByLabel('Upload file').setInputFiles(path.join(__dirname, 'myfile.pdf'));

// Select multiple files
await page.getByLabel('Upload files').setInputFiles([
  path.join(__dirname, 'file1.txt'),
  path.join(__dirname, 'file2.txt'),
]);

// Select a directory
await page.getByLabel('Upload directory').setInputFiles(path.join(__dirname, 'mydir'));

// Remove all the selected files
await page.getByLabel('Upload file').setInputFiles([]);

// Upload buffer from memory
await page.getByLabel('Upload file').setInputFiles({
  name: 'file.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('this is test')
});
```

**Arguments**

- `files` (`string | Array<string> | Object | Array<Object>`)
  - A file path, an array of file paths, a file payload, or an array of file payloads.
  - File payload properties:
    - `name` (`string`): file name.
    - `mimeType` (`string`): file type.
    - `buffer` (`Buffer`): file content.
- `options` (`Object`, optional)
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**

- `Promise<void>`

**Details**

- Sets the file input's value to the specified file paths or files.
- Resolves relative file paths from the current working directory.
- Clears the selected files when given an empty array.
- Expects the locator to target an input element. If it targets a `<label>` with an associated control, sets files on that control instead.

**tap**

Perform a tap gesture on the element matching the locator. For examples of emulating other gestures by manually dispatching touch events, see the emulating legacy touch events page.

**Usage**
```typescript
await locator.tap();
await locator.tap(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `modifiers` (`Array<"Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift">`, optional)
    - Modifier keys to press. Only the specified modifiers are pressed during the operation, then the current modifiers are restored.
    - If omitted, uses the modifiers currently pressed.
    - `ControlOrMeta` resolves to `Control` on Windows and Linux, and to `Meta` on macOS.
  - `noWaitAfter` (`boolean`, optional; deprecated)
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`): horizontal coordinate relative to the element's padding-box top-left corner.
    - `y` (`number`): vertical coordinate relative to the element's padding-box top-left corner.
    - If omitted, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view. Defaults to `"auto"`, which scrolls when needed, including within nested scrollable containers.
    - `"none"` prevents scrolling and causes the action to fail if the element is not already in the viewport. Use this to check whether the element is reachable without scrolling.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout. Change the timeout with `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`, or pass `timeout: 0` to disable it.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default with the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - Performs only actionability checks and skips the tap. Defaults to `false`.
    - Useful for waiting until the element is ready. Modifiers are still pressed during a trial, which allows testing elements visible only when those keys are pressed.

**Returns**

- `Promise<void>`

**Details**

This method taps the element by performing the following steps:

- Wait for actionability checks on the element, unless the `force` option is set.
- Scroll the element into view if needed.
- Use `page.touchscreen` to tap the center of the element or the specified position.
- Throw if the element is detached from the DOM at any moment during the action.
- Throw a `TimeoutError` if all steps do not finish within the specified timeout. Passing `timeout: 0` disables the timeout.

> [!NOTE]
> `element.tap()` requires the `hasTouch` option of the browser context to be set to `true`.

**textContent**

Returns the node.textContent.

> [!NOTE]
> **Asserting text**
>
> If you need to assert text on the page, prefer `expect(locator).toHaveText()` to avoid flakiness. See the assertions guide for more details.

**Usage**

```typescript
await locator.textContent();
await locator.textContent(options);
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default using the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<null | string>`

**toString**

Returns a human-readable representation of the locator, using the locator.description() if one exists; otherwise, it generates a string based on the locator's selector.

**Usage**

```typescript
locator.toString();
```

**Returns**
- `string`

**uncheck**

Ensure that checkbox or radio element is unchecked.

**Usage**

```typescript
await page.getByRole('checkbox').uncheck();
```

**Arguments**

- `options` (`Object`, optional)
  - `force` (`boolean`, optional)
    - Whether to bypass the actionability checks. Defaults to `false`.
  - `noWaitAfter` (`boolean`, optional)
    - **Deprecated**
    - This option has no effect.
  - `position` (`Object`, optional)
    - `x` (`number`)
    - `y` (`number`)
    - A point relative to the top-left corner of the element's padding box.
    - If not specified, Playwright uses a visible point of the element.
  - `scroll` (`"auto" | "none"`, optional; added in v1.62)
    - Controls whether Playwright scrolls the element into view before performing the action.
    - Defaults to `"auto"`, which scrolls the element into view when necessary, including nested scrollable containers.
    - With `"none"`, Playwright does not scroll the element and the action fails if the element is outside the viewport.
    - Useful for checking whether an element is reachable without additional scrolling.
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default using the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.
  - `trial` (`boolean`, optional)
    - When `true`, performs only the actionability checks and skips the action.
    - Defaults to `false`.
    - Useful for waiting until the element is ready without performing the action.

**Returns**
- `Promise<void>`

**Details**

This method unchecks the element by performing the following steps:

- Ensure the element is a checkbox or radio input.
  - If it is not, the method throws an error.
  - If it is already unchecked, the method returns immediately.
- Wait for the element's actionability checks, unless the `force` option is set.
- Scroll the element into view if needed.
- Use `page.mouse` to click the center of the element.
- Verify that the element is now unchecked.
  - If it is still checked, the method throws an error.
- Throw if the element is detached from the DOM at any moment during the action.
- Throw a `TimeoutError` if all steps do not finish within the specified timeout.
  - Passing `timeout: 0` disables the timeout.

**visible**

Returns a locator that matches only visible elements, ignoring the invisible ones. This is the recommended way to distinguish elements by visibility, as opposed to the :visible CSS pseudo-class.

Note that visibility is checked every time the locator is used, and not at the moment of the locator.visible() call.

**Usage**

Consider a page with two buttons, the first invisible and the second visible.

```typescript
<button style='display: none'>Invisible</button>
<button>Visible</button>
```

This will only find the second button, because it is visible, and then click it.

```typescript
await page.locator('button').visible().click();
```

To match invisible elements instead, use locator.filter() with the visible option set to false.

**Returns**
- `Promise<Locator>`

**waitFor**

Returns when element specified by locator satisfies the state option.

If target element already satisfies the condition, the method returns immediately. Otherwise, waits for up to timeout milliseconds until the condition is met.

**Usage**

```typescript
const orderSent = page.locator('#order-sent');
await orderSent.waitFor();
```

**Arguments**

- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional; added in v1.62)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `state` (`"attached" | "detached" | "visible" | "hidden"`, optional)
    - Defaults to `"visible"`.
    - `"attached"`: waits for the element to be present in the DOM.
    - `"detached"`: waits for the element to be absent from the DOM.
    - `"visible"`: waits for the element to have a non-empty bounding box and no `visibility:hidden`.
      - Elements without content or with `display:none` have an empty bounding box and are not considered visible.
    - `"hidden"`: waits for the element to be detached or have an empty bounding box or `visibility:hidden`.
      - This is the opposite of `"visible"`.
  - `timeout` (`number`, optional)
    - Maximum time in milliseconds. Defaults to `0` (no timeout).
    - Change the default using the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**waitForFunction**

Returns when pageFunction returns a truthy value, called with the matching element as a first argument, and arg as a second argument.

This is a generic way to wait for an element to reach a custom condition without asserting it. The locator is re-resolved on each retry, so it tolerates the element being re-rendered while waiting.

If pageFunction returns a Promise, this method will wait for the promise to resolve before checking its value.

If pageFunction throws or rejects, this method throws.

**usage**
Wait for an attribute to appear:

```typescript
const toggle = page.getByRole('button', { name: 'Menu' });
await toggle.click();
await toggle.waitForFunction(element => element.hasAttribute('aria-expanded'));
```

Passing argument to pageFunction:

```typescript
await page.getByTestId('status').waitForFunction((element, value) => {
  return element.textContent === value;
}, 'Ready');
```

**Arguments**

- `pageFunction` (`function | string`)
  - Function to evaluate in the page context.
- `arg` (`EvaluationArgument`, optional)
  - Optional argument to pass to `pageFunction`.
- `options` (`Object`, optional)
  - `signal` (`AbortSignal`, optional)
    - Cancels the operation when aborted and throws an error.
    - Providing a signal does not disable the default timeout.
    - Change the timeout using `browserContext.setDefaultTimeout()` or `page.setDefaultTimeout()`.
    - Pass `timeout: 0` to disable the timeout entirely.
  - `timeout` (`number`, optional)
    - Maximum time to wait in milliseconds. Defaults to `0` (no timeout).
    - Change the default using the `actionTimeout` config option, `browserContext.setDefaultTimeout()`, or `page.setDefaultTimeout()`.

**Returns**
- `Promise<void>`

**within**

Returns a locator that matches this locator's elements inside each element matched by locator.

Note that relative locators, such as locator.nth() or locator.first(), are resolved separately inside each matched parent. In the example below, page.getByRole('cell').nth(2) picks the third cell of every row, not the third cell in the whole table.

**usage**

```typescript
const thirdColumn = page.getByRole('cell').nth(2).within(page.getByRole('row'));
await expect(thirdColumn).toHaveText(['Apple', 'Banana', 'Cherry']);
```

**Arguments**

- `locator` (`Locator`)
  - Locator matching the parent elements to search within.

**Returns**
- `Locator`