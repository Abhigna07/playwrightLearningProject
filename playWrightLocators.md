**getByAltText**

Allows locating elements by their alt text.

**Usage**

For example, this method will find the image by alt text "Playwright logo":

```html
<img alt='Playwright logo'>
```
```typescript
await page.getByAltText('Playwright logo').click();
```
**Arguments**

- `text` (`string | RegExp`)
  - Text to locate the element for.
- `options` (`Object`, optional)
  - `exact` (`boolean`, optional)
    - Whether to find a case-sensitive, whole-string match. Defaults to `false`.
    - Ignored when locating by a regular expression.
    - Exact matching still trims whitespace.

**Returns**
- `Locator` 

> [!NOTE]
> `getByAltText()` matches an element's `alt` attribute, not its visible text content.

**getByLabel**

Allows locating input elements by the text of an associated `<label>`, an element referenced by `aria-labelledby`, or an `aria-label` attribute.

Associated `<label>` elements are also supported for form-associated custom elements.

**Usage**

For example, these inputs use an associated `<label>`, `aria-labelledby`, and `aria-label`:

```html
<label for="username">Username</label>
<input id="username">

<span id="email-label">Email</span>
<input aria-labelledby="email-label">

<input aria-label="Password" type="password">
```
```typescript
await page.getByLabel('Username').fill('john');
await page.getByLabel('Email').fill('john@example.com');
await page.getByLabel('Password').fill('secret');
```

**Arguments**

- `text` (`string | RegExp`)
  - Text to locate the element for.
- `options` (`Object`, optional)
  - `exact` (`boolean`, optional)
    - Whether to find a case-sensitive, whole-string match. Defaults to `false`.
    - Ignored when locating by a regular expression.
    - Exact matching still trims whitespace.

**Returns**
- `Locator` 

**getByPlaceholder**

Allows locating input elements by the placeholder text.

**Usage**

For example, consider the following DOM structure.

```html
<input type="email" placeholder="name@example.com" />
```

You can fill the input after locating it by the placeholder text:

```typescript
await page
    .getByPlaceholder('name@example.com')
    .fill('playwright@microsoft.com');
```
**Arguments**

- `text` (`string | RegExp`)
  - Text to locate the element for.
- `options` (`Object`, optional)
  - `exact` (`boolean`, optional)
    - Whether to find a case-sensitive, whole-string match. Defaults to `false`.
    - Ignored when locating by a regular expression.
    - Exact matching still trims whitespace.

**Returns**
- `Locator` 

**getByTestId**

Locate element by the test id.

**Usage**
Consider the following DOM structure.

```html
<button data-testid="directions">Itinéraire</button>
```

You can locate the element by its test id:

```typescript
await page.getByTestId('directions').click();
```

**Arguments**

- `testId` (`string | RegExp`)
  - ID to locate the element by.

**Returns**
- `Locator` 

**Details**

By default, the data-testid attribute is used as a test id. Use selectors.setTestIdAttribute() to configure a different test id attribute if necessary.

// Set custom test id attribute from @playwright/test config:
import { defineConfig } from '@playwright/test';

```typescript
export default defineConfig({
  use: {
    testIdAttribute: 'data-pw'
  },
});

```

**getByText**

Allows locating elements that contain given text.

See also locator.filter() that allows to match by another criteria, like an accessible role, and then filter by the text content.

**Usage**

Consider the following DOM structure:

```html
<div>Hello <span>world</span></div>
<div>Hello</div>
```

You can locate by text substring, exact string, or a regular expression:

```typescript
// Matches <span>
page.getByText('world');

// Matches first <div>
page.getByText('Hello world');

// Matches second <div>
page.getByText('Hello', { exact: true });

// Matches both <div>s
page.getByText(/Hello/);

// Matches second <div>
page.getByText(/^hello$/i);
```

**Arguments**

- `text` (`string | RegExp`)
  - Text to locate the element for.
- `options` (`Object`, optional)
  - `exact` (`boolean`, optional)
    - Whether to find a case-sensitive, whole-string match. Defaults to `false`.
    - Ignored when locating by a regular expression.
    - Exact matching still trims whitespace.

**Returns**
- `Locator` 

**Details**

Matching by text always normalizes whitespace, even with exact match. For example, it turns multiple spaces into one, turns line breaks into spaces and ignores leading and trailing whitespace.

> [!NOTE]
> Input elements of type `button` or `submit` are matched by their `value` instead of text content.

```html
<input type="button" value="Log in">
```

```typescript
await page.getByText('Log in').click();
```

**getByTitle**

Allows locating elements by their title attribute.

**Usage**

Consider the following DOM structure.

```html
<span title='Issues count'>25 issues</span>
```

You can check the issues count after locating it by the title text:

```typescript
await expect(page.getByTitle('Issues count')).toHaveText('25 issues');
```

**Arguments**

- `text` (`string | RegExp`)
  - Text to locate the element for.
- `options` (`Object`, optional)
  - `exact` (`boolean`, optional)
    - Whether to find a case-sensitive, whole-string match. Defaults to `false`.
    - Ignored when locating by a regular expression.
    - Exact matching still trims whitespace.

**Returns**
- `Locator` 

**getByRole**

Allows locating elements by their ARIA role, ARIA attributes and accessible name.

**Usage**

Consider the following DOM structure.


```html
<h3>Sign up</h3>
<label>
  <input type="checkbox" /> Subscribe
</label>
<br/>
<button>Submit</button>
```

You can locate each element by its implicit role:

```typescript
await expect(page.getByRole('heading', { name: 'Sign up' })).toBeVisible();

await page.getByRole('checkbox', { name: 'Subscribe' }).check();

await page.getByRole('button', { name: /submit/i }).click();
```

**Arguments**

- `role` (required ARIA role)
  - `"alert" | "alertdialog" | "application" | "article" | "banner" | "blockquote" | "button" | "caption" | "cell" | "checkbox" | "code" | "columnheader" | "combobox" | "complementary" | "contentinfo" | "definition" | "deletion" | "dialog" | "directory" | "document" | "emphasis" | "feed" | "figure" | "form" | "generic" | "grid" | "gridcell" | "group" | "heading" | "img" | "insertion" | "link" | "list" | "listbox" | "listitem" | "log" | "main" | "marquee" | "math" | "meter" | "menu" | "menubar" | "menuitem" | "menuitemcheckbox" | "menuitemradio" | "navigation" | "none" | "note" | "option" | "paragraph" | "presentation" | "progressbar" | "radio" | "radiogroup" | "region" | "row" | "rowgroup" | "rowheader" | "scrollbar" | "search" | "searchbox" | "separator" | "slider" | "spinbutton" | "status" | "strong" | "subscript" | "superscript" | "switch" | "tab" | "table" | "tablist" | "tabpanel" | "term" | "textbox" | "time" | "timer" | "toolbar" | "tooltip" | "tree" | "treegrid" | "treeitem"`
- `options` (`Object`, optional)
  - `checked` (`boolean`, optional)
    - An attribute usually set by `aria-checked` or native `<input type="checkbox">` controls.
    - Learn more about `aria-checked`.
  - `description` (`string | RegExp`, optional; added in v1.60)
    - Matches the accessible description. By default, matching is case-insensitive and searches for a substring; use `exact` to control this behavior.
    - Learn more about accessible descriptions.
  - `disabled` (`boolean`, optional)
    - An attribute usually set by `aria-disabled` or `disabled`.
    - Unlike most other attributes, `disabled` is inherited through the DOM hierarchy. Learn more about `aria-disabled`.
  - `exact` (`boolean`, optional; added in v1.28)
    - Whether `name` and `description` are matched exactly: case-sensitive and whole-string. Defaults to `false`.
    - Ignored when the value is a regular expression. Exact matching still trims whitespace.
  - `expanded` (`boolean`, optional)
    - An attribute usually set by `aria-expanded`.
    - Learn more about `aria-expanded`.
  - `includeHidden` (`boolean`, optional)
    - Controls whether hidden elements are matched. By default, only non-hidden elements, as defined by ARIA, are matched by the role selector.
    - Learn more about `aria-hidden`.
  - `level` (`number`, optional)
    - A number attribute usually present for the `heading`, `listitem`, `row`, and `treeitem` roles, with default values for `<h1>`-`<h6>` elements.
    - Learn more about `aria-level`.
  - `name` (`string | RegExp`, optional)
    - Matches the accessible name. By default, matching is case-insensitive and searches for a substring; use `exact` to control this behavior.
    - Learn more about accessible names.
  - `pressed` (`boolean`, optional)
    - An attribute usually set by `aria-pressed`.
    - Learn more about `aria-pressed`.
  - `selected` (`boolean`, optional)
    - An attribute usually set by `aria-selected`.
    - Learn more about `aria-selected`.

**Returns**
- `Locator` 

**Details**

Role selector does not replace accessibility audits and conformance tests, but rather gives early feedback about the ARIA guidelines.

Many html elements have an implicitly defined role that is recognized by the role selector. You can find all the supported roles here. ARIA guidelines do not recommend duplicating implicit roles and attributes by setting role and/or aria-* attributes to default values.

### Role and accessible name guide

The `name` option matches an element's **accessible name**, not necessarily its visible text or `name` attribute. The name depends on the role and HTML element:

- **Content**: the element's text can provide its name. An explicit accessible label can override it.
- **Label**: use the accessible label, such as an associated `<label>`, `aria-labelledby`, or `aria-label`. Where applicable, HTML features such as `alt`, `<legend>`, or `<caption>` can provide a name.
- **No name**: the role is not normally named. Locate it by role and context or use `getByText()` for its text instead.

These are common cases, not a complete naming algorithm. For example, an explicit `aria-label` can differ from visible text. A control's current value is not normally its name, and a placeholder may be used as a fallback for some inputs when no other name is provided. Inspect the accessibility tree when unsure.

| Role | When to use it | Name to consider |
| --- | --- | --- |
| `alert` | An important, time-sensitive message. | Label, if provided; message text is not normally its name. |
| `alertdialog` | A dialog requiring a response to an important message. | Label, typically its title. |
| `application` | A region with application-like keyboard interaction. | Label describing the application. |
| `article` | A self-contained article or entry. | Label, if provided, often its heading. |
| `banner` | The site-wide header landmark. | Label, if provided; often unnamed. |
| `blockquote` | A quotation from another source, usually `<blockquote>`. | Label, if provided; quotation text is not normally its name. |
| `button` | An actionable button, usually `<button>`. | Content, or its label; an input button can use its `value`. |
| `caption` | A table or figure caption. | No name; use its text or the associated table's name. |
| `cell` | A cell in a table, usually `<td>`. | Content, such as the cell's text. |
| `checkbox` | A checked or unchecked option, usually `<input type="checkbox">`. | Content or the associated label. |
| `code` | A fragment of computer code, usually `<code>`. | No name; locate its text instead. |
| `columnheader` | A header for a table column, usually `<th scope="col">`. | Content, such as the heading text. |
| `combobox` | An input or select with a choice popup. | Label, not the selected value. |
| `complementary` | Supporting content, such as a sidebar or `<aside>`. | Label, if provided, to distinguish it from other landmarks. |
| `contentinfo` | The site-wide footer landmark. | Label, if provided; often unnamed. |
| `definition` | A definition, such as a `<dd>`. | Label, if provided; definition text is not normally its name. |
| `deletion` | Deleted content, usually `<del>`. | No name; locate its text instead. |
| `dialog` | A dialog window, often `<dialog>`. | Label, typically its visible title. |
| `directory` | A directory-like list; this role is deprecated. | Label, if provided; prefer an appropriate list role. |
| `document` | A document or document-like region. | Label, if provided. |
| `emphasis` | Emphasized content, usually `<em>`. | No name; locate its text instead. |
| `feed` | A scrollable collection of articles. | Label describing the feed. |
| `figure` | A figure, usually `<figure>`. | Label or associated `<figcaption>`, if provided. |
| `form` | A named form landmark. | Label describing the form; a form normally needs an accessible name to expose this role. |
| `generic` | A generic container without specific semantics. | No name; prefer a meaningful role or locate within a named parent. |
| `grid` | An interactive grid of cells. | Label describing the grid. |
| `gridcell` | A cell in an interactive grid. | Content, such as the cell's text. |
| `group` | A related group of controls or content. | Label, such as a `<fieldset>`'s `<legend>`, if provided. |
| `heading` | A heading, usually `<h1>` through `<h6>`. | Content, such as the heading text. |
| `img` | An image, usually `<img>`. | Label, commonly the image's `alt` text. |
| `insertion` | Inserted content, usually `<ins>`. | No name; locate its text instead. |
| `link` | A navigation link, usually `<a href="...">`. | Content, or a label such as an image's `alt` text. |
| `list` | A list, usually `<ul>` or `<ol>`. | Label, if provided; list item text is not normally its name. |
| `listbox` | A widget for choosing from options. | Label describing the choice, not the selected option. |
| `listitem` | An item in a list, usually `<li>`. | Label, if provided; item text is not normally its name. |
| `log` | A live region for sequential updates, such as a chat log. | Label, if provided, describing the log. |
| `main` | The page's main content landmark, usually `<main>`. | Label, if provided; often unnamed. |
| `marquee` | A live region with nonessential changing information. | Label, if provided. |
| `math` | Mathematical content. | Label, if provided, describing the expression. |
| `meter` | A measurement within a known range, usually `<meter>`. | Label describing the measurement, not its current value. |
| `menu` | A menu of actions or functions. | Label, if provided, describing the menu. |
| `menubar` | A persistent horizontal menu. | Label, if provided, describing the menubar. |
| `menuitem` | An action or link inside a menu. | Content, such as the item text. |
| `menuitemcheckbox` | A checkable menu item. | Content, such as the item text. |
| `menuitemradio` | A menu item in a mutually exclusive group. | Content, such as the item text. |
| `navigation` | A group of navigation links, usually `<nav>`. | Label, if provided, such as `Main navigation`. |
| `none` | Removes an element's semantic role. | No name; prefer a meaningful role or locator. |
| `note` | Content set apart as a note. | Label, if provided; note text is not normally its name. |
| `option` | A selectable item in a listbox, usually `<option>`. | Content, such as the option text. |
| `paragraph` | A paragraph, usually `<p>`. | No name; locate its text instead. |
| `presentation` | Removes an element's semantic role, like `none`. | No name; prefer a meaningful role or locator. |
| `progressbar` | Progress toward completing a task, usually `<progress>`. | Label describing the task, not the current value. |
| `radio` | One option in a mutually exclusive group, usually `<input type="radio">`. | Content or the associated label. |
| `radiogroup` | A group of related radio buttons. | Label describing the choice. |
| `region` | An important named section of a page. | Label describing the section; a `<section>` normally needs a name to expose this role. |
| `row` | A row in a table or grid, usually `<tr>`. | Content may contribute to its name; scope to the table and filter by cell text when clearer. |
| `rowgroup` | A group of table rows, such as `<thead>`, `<tbody>`, or `<tfoot>`. | Label, if provided; usually unnamed. |
| `rowheader` | A header for a table row, usually `<th scope="row">`. | Content, such as the heading text. |
| `scrollbar` | A custom scrollbar controlling a content area. | Label, if provided, describing the controlled area. |
| `search` | A search landmark, such as a `<search>` element. | Label, if provided, to distinguish multiple search landmarks. |
| `searchbox` | A search input, usually `<input type="search">`. | Label describing the search; a placeholder can be a fallback. |
| `separator` | A divider between sections or items, usually `<hr>`. | Label, if provided; often unnamed. |
| `slider` | A range input, usually `<input type="range">`. | Label describing the setting, not its current value. |
| `spinbutton` | A numeric input with increment and decrement controls. | Label describing the setting, not its current value. |
| `status` | A live region for advisory status updates. | Label, if provided; status text is not normally its name. |
| `strong` | Strongly important content, usually `<strong>`. | No name; locate its text instead. |
| `subscript` | Subscript text, usually `<sub>`. | No name; locate its text instead. |
| `superscript` | Superscript text, usually `<sup>`. | No name; locate its text instead. |
| `switch` | An on/off control. | Content or its associated label, not its on/off state. |
| `tab` | A tab that selects a panel. | Content, such as the tab text. |
| `table` | A non-interactive data table, usually `<table>`. | Label or associated `<caption>`, if provided. |
| `tablist` | A group of tabs. | Label, if provided, describing the group. |
| `tabpanel` | The panel associated with a tab. | Label, commonly provided by the associated tab through `aria-labelledby`. |
| `term` | A term being defined, usually `<dt>`. | No name; locate its text instead. |
| `textbox` | A text input or textarea. | Label describing the field; a placeholder can be a fallback. |
| `time` | A date or time, usually `<time>`. | No name; locate its text instead. |
| `timer` | An updating elapsed or remaining time display. | Label, if provided, describing the timer. |
| `toolbar` | A group of frequently used controls. | Label describing the toolbar. |
| `tooltip` | Contextual help shown for another element. | Content may provide its name; the tooltip text commonly describes its associated control. |
| `tree` | A hierarchical tree widget. | Label describing the tree. |
| `treegrid` | An interactive grid with hierarchical rows. | Label describing the tree grid. |
| `treeitem` | An item in a tree. | Content, such as the item text. |

For example:

```html
<button>Save</button>
<label for="email">Email address</label>
<input id="email" placeholder="name@example.com">
<img src="logo.png" alt="Company logo">
```

```typescript
page.getByRole('button', { name: 'Save' });
page.getByRole('textbox', { name: 'Email address' });
page.getByRole('img', { name: 'Company logo' });
```

See the [ARIA role definitions](https://www.w3.org/TR/wai-aria-1.2/#role_definitions), [ARIA in HTML](https://www.w3.org/TR/html-aria/), and [accessible name computation](https://www.w3.org/TR/accname/) for details and exceptions.