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

#### Quick cheat sheet

| Element | Usually use as `name` |
| --- | --- |
| Button, link, heading, tab | Visible text |
| Input, checkbox, radio, dropdown | Associated label |
| Image | `alt` text |
| Dialog, region, navigation | Accessible label or title |
| Table | Caption or accessible label |
| Paragraph, generic container | Usually no name; use `getByText()` or scope the locator |

> [!NOTE]
> `aria-label` or `aria-labelledby` can override visible text. The accessible name is not necessarily the HTML `name` attribute.

#### Name sources

- **Content**: the element's text can provide its name. An explicit accessible label can override it.
- **Label**: use the accessible label, such as an associated `<label>`, `aria-labelledby`, or `aria-label`. Where applicable, HTML features such as `alt`, `<legend>`, or `<caption>` can provide a name.
- **No name**: the role is not normally named. Locate it by role and context or use `getByText()` for its text instead.

These are common cases, not a complete naming algorithm. For example, an explicit `aria-label` can differ from visible text. A control's current value is not normally its name, and a placeholder may be used as a fallback for some inputs when no other name is provided. Inspect the accessibility tree when unsure.

Each DOM example is independent. The locators return a `Locator`; use an action or assertion to execute it. Add context or filters if a page contains multiple matches. Custom widget snippets illustrate roles and names only; real widgets also need appropriate keyboard behavior, states, and relationships.

| Role | When to use it | Name to consider | Example DOM | Playwright locator |
| --- | --- | --- | --- | --- |
| `alert` | Important, time-sensitive message. | Label, if provided; message text is not normally its name. | `<div role="alert" aria-label="Error">Failed</div>` | `page.getByRole('alert', { name: 'Error' })` |
| `alertdialog` | Dialog requiring a response to an important message. | Label, typically its title. | `<div role="alertdialog" aria-label="Confirm">Delete?</div>` | `page.getByRole('alertdialog', { name: 'Confirm' })` |
| `application` | Region with application-like keyboard interaction. | Label describing the application. | `<div role="application" aria-label="Editor"></div>` | `page.getByRole('application', { name: 'Editor' })` |
| `article` | Self-contained article or entry. | Label, if provided. | `<article aria-label="News">Story</article>` | `page.getByRole('article', { name: 'News' })` |
| `banner` | Site-wide header landmark. | Label, if provided; often unnamed. | `<header>Site header</header>` | `page.getByRole('banner')` |
| `blockquote` | Quotation from another source. | Label, if provided; quotation text is not normally its name. | `<blockquote>A quotation</blockquote>` | `page.getByRole('blockquote')` |
| `button` | Actionable button. | Content or label; an input button can use its `value`. | `<button>Save</button>` | `page.getByRole('button', { name: 'Save' })` |
| `caption` | Table or figure caption. | No name; use its text or the associated table's name. | `<table><caption>Prices</caption></table>` | `page.getByRole('caption')` |
| `cell` | Cell in a table. | Content, such as the cell's text. | `<table><tr><td>Apple</td></tr></table>` | `page.getByRole('cell', { name: 'Apple' })` |
| `checkbox` | Checked or unchecked option. | Content or associated label. | `<label><input type="checkbox">Subscribe</label>` | `page.getByRole('checkbox', { name: 'Subscribe' })` |
| `code` | Fragment of computer code. | No name; locate its text instead. | `<code>hello()</code>` | `page.getByRole('code').filter({ hasText: 'hello()' })` |
| `columnheader` | Header for a table column. | Content, such as the heading text. | `<table><tr><th scope="col">Price</th></tr></table>` | `page.getByRole('columnheader', { name: 'Price' })` |
| `combobox` | Input or select with a choice popup. | Label, not the selected value. | `<label>City <select><option>Paris</option></select></label>` | `page.getByRole('combobox', { name: 'City' })` |
| `complementary` | Supporting content, such as a sidebar. | Label, if provided. | `<aside aria-label="Related">Links</aside>` | `page.getByRole('complementary', { name: 'Related' })` |
| `contentinfo` | Site-wide footer landmark. | Label, if provided; often unnamed. | `<footer>Site footer</footer>` | `page.getByRole('contentinfo')` |
| `definition` | A definition. | Label, if provided; definition text is not normally its name. | `<dl><dt>API</dt><dd>Interface</dd></dl>` | `page.getByRole('definition').filter({ hasText: 'Interface' })` |
| `deletion` | Deleted content. | No name; locate its text instead. | `<del>Old price</del>` | `page.getByRole('deletion').filter({ hasText: 'Old price' })` |
| `dialog` | Dialog window. | Label, typically its visible title. | `<dialog open aria-label="Settings">Settings</dialog>` | `page.getByRole('dialog', { name: 'Settings' })` |
| `directory` | Directory-like list; deprecated. | Label, if provided; prefer a list. | `<div role="directory" aria-label="Files"></div>` | `page.getByRole('directory', { name: 'Files' })` |
| `document` | Document-like region. | Label, if provided. | `<div role="document" aria-label="Report">Report</div>` | `page.getByRole('document', { name: 'Report' })` |
| `emphasis` | Emphasized content. | No name; locate its text instead. | `<em>Important</em>` | `page.getByRole('emphasis').filter({ hasText: 'Important' })` |
| `feed` | Scrollable collection of articles. | Label describing the feed. | `<div role="feed" aria-label="Updates"></div>` | `page.getByRole('feed', { name: 'Updates' })` |
| `figure` | Figure with optional caption. | Label or associated `<figcaption>`, if provided. | `<figure><figcaption>Sales</figcaption></figure>` | `page.getByRole('figure', { name: 'Sales' })` |
| `form` | Named form landmark. | Label describing the form. | `<form aria-label="Sign in"></form>` | `page.getByRole('form', { name: 'Sign in' })` |
| `generic` | Generic container without specific semantics. | No name; prefer a meaningful role or named parent. | `<div>Content</div>` | `page.locator('body').getByRole('generic').filter({ hasText: 'Content' })` |
| `grid` | Interactive grid of cells. | Label describing the grid. | `<div role="grid" aria-label="Schedule"></div>` | `page.getByRole('grid', { name: 'Schedule' })` |
| `gridcell` | Cell in an interactive grid. | Content, such as the cell's text. | `<div role="grid"><div role="row"><div role="gridcell">9 AM</div></div></div>` | `page.getByRole('gridcell', { name: '9 AM' })` |
| `group` | Related group of controls or content. | Label, such as a `<fieldset>`'s `<legend>`. | `<fieldset><legend>Shipping</legend></fieldset>` | `page.getByRole('group', { name: 'Shipping' })` |
| `heading` | Heading, usually `<h1>` through `<h6>`. | Content, such as the heading text. | `<h2>Account</h2>` | `page.getByRole('heading', { name: 'Account', level: 2 })` |
| `img` | Image. | Label, commonly the image's `alt` text. | `<img src="logo.png" alt="Company logo">` | `page.getByRole('img', { name: 'Company logo' })` |
| `insertion` | Inserted content. | No name; locate its text instead. | `<ins>New text</ins>` | `page.getByRole('insertion').filter({ hasText: 'New text' })` |
| `link` | Navigation link. | Content or label, such as an image's `alt` text. | `<a href="/help">Help</a>` | `page.getByRole('link', { name: 'Help' })` |
| `list` | List, usually `<ul>` or `<ol>`. | Label, if provided; item text is not normally its name. | `<ul aria-label="Fruits"><li>Apple</li></ul>` | `page.getByRole('list', { name: 'Fruits' })` |
| `listbox` | Widget for choosing from options. | Label describing the choice, not the selected option. | `<select multiple aria-label="Fruits"><option>Apple</option></select>` | `page.getByRole('listbox', { name: 'Fruits' })` |
| `listitem` | Item in a list. | Label, if provided; item text is not normally its name. | `<ul><li>Apple</li></ul>` | `page.getByRole('listitem').filter({ hasText: 'Apple' })` |
| `log` | Live region for sequential updates. | Label, if provided. | `<div role="log" aria-label="Chat">Hello</div>` | `page.getByRole('log', { name: 'Chat' })` |
| `main` | Page's main content landmark. | Label, if provided; often unnamed. | `<main>Page content</main>` | `page.getByRole('main')` |
| `marquee` | Live region with nonessential changing information. | Label, if provided. | `<div role="marquee" aria-label="Ticker">News</div>` | `page.getByRole('marquee', { name: 'Ticker' })` |
| `math` | Mathematical content. | Label describing the expression, if provided. | `<div role="math" aria-label="One plus one">1 + 1</div>` | `page.getByRole('math', { name: 'One plus one' })` |
| `meter` | Measurement within a known range. | Label describing the measurement, not its value. | `<label>Battery <meter value="0.5">50%</meter></label>` | `page.getByRole('meter', { name: 'Battery' })` |
| `menu` | Menu of actions or functions. | Label, if provided. | `<div role="menu" aria-label="Actions"></div>` | `page.getByRole('menu', { name: 'Actions' })` |
| `menubar` | Persistent horizontal menu. | Label, if provided. | `<div role="menubar" aria-label="Editor"></div>` | `page.getByRole('menubar', { name: 'Editor' })` |
| `menuitem` | Action or link inside a menu. | Content, such as the item text. | `<div role="menu"><div role="menuitem">Save</div></div>` | `page.getByRole('menuitem', { name: 'Save' })` |
| `menuitemcheckbox` | Checkable menu item. | Content, such as the item text. | `<div role="menu"><div role="menuitemcheckbox" aria-checked="false">Wrap</div></div>` | `page.getByRole('menuitemcheckbox', { name: 'Wrap' })` |
| `menuitemradio` | Menu item in a mutually exclusive group. | Content, such as the item text. | `<div role="menu"><div role="menuitemradio" aria-checked="true">Small</div></div>` | `page.getByRole('menuitemradio', { name: 'Small' })` |
| `navigation` | Group of navigation links. | Label, if provided. | `<nav aria-label="Main navigation"></nav>` | `page.getByRole('navigation', { name: 'Main navigation' })` |
| `none` | Removes an element's semantic role. | No name; prefer a meaningful role or locator. | `<ul role="none"><li>Apple</li></ul>` | `page.getByRole('none')` |
| `note` | Content set apart as a note. | Label, if provided; note text is not normally its name. | `<div role="note" aria-label="Tip">Save often</div>` | `page.getByRole('note', { name: 'Tip' })` |
| `option` | Selectable item in a listbox. | Content, such as the option text. | `<select><option>Apple</option></select>` | `page.getByRole('option', { name: 'Apple' })` |
| `paragraph` | Paragraph of text. | No name; locate its text instead. | `<p>Welcome</p>` | `page.getByRole('paragraph').filter({ hasText: 'Welcome' })` |
| `presentation` | Removes an element's semantic role, like `none`. | No name; prefer a meaningful role or locator. | `<ul role="presentation"><li>Apple</li></ul>` | `page.getByRole('presentation')` |
| `progressbar` | Progress toward completing a task. | Label describing the task, not the value. | `<label>Upload <progress value="50" max="100"></progress></label>` | `page.getByRole('progressbar', { name: 'Upload' })` |
| `radio` | One option in a mutually exclusive group. | Content or associated label. | `<label><input type="radio" name="size">Small</label>` | `page.getByRole('radio', { name: 'Small' })` |
| `radiogroup` | Group of related radio buttons. | Label describing the choice. | `<div role="radiogroup" aria-label="Size"></div>` | `page.getByRole('radiogroup', { name: 'Size' })` |
| `region` | Important named section. | Label describing the section. | `<section aria-label="Overview">Summary</section>` | `page.getByRole('region', { name: 'Overview' })` |
| `row` | Row in a table or grid. | Content may contribute; filtering by cell text can be clearer. | `<table><tr><td>Apple</td></tr></table>` | `page.getByRole('row').filter({ hasText: 'Apple' })` |
| `rowgroup` | Group of table rows. | Label, if provided; usually unnamed. | `<table><tbody><tr><td>Apple</td></tr></tbody></table>` | `page.getByRole('rowgroup')` |
| `rowheader` | Header for a table row. | Content, such as the heading text. | `<table><tr><th scope="row">Apple</th></tr></table>` | `page.getByRole('rowheader', { name: 'Apple' })` |
| `scrollbar` | Custom scrollbar controlling a content area. | Label, if provided. | `<div id="content">Content</div><div role="scrollbar" aria-label="Content scroll" aria-controls="content" aria-valuenow="0" aria-orientation="vertical"></div>` | `page.getByRole('scrollbar', { name: 'Content scroll' })` |
| `search` | Search landmark. | Label, if provided. | `<search aria-label="Site search"></search>` | `page.getByRole('search', { name: 'Site search' })` |
| `searchbox` | Search input. | Label describing the search; a placeholder can be a fallback. | `<label>Search <input type="search"></label>` | `page.getByRole('searchbox', { name: 'Search' })` |
| `separator` | Divider between sections or items. | Label, if provided; often unnamed. | `<hr>` | `page.getByRole('separator')` |
| `slider` | Range input. | Label describing the setting, not its value. | `<label>Volume <input type="range"></label>` | `page.getByRole('slider', { name: 'Volume' })` |
| `spinbutton` | Numeric input with increment and decrement controls. | Label describing the setting, not its value. | `<label>Quantity <input type="number"></label>` | `page.getByRole('spinbutton', { name: 'Quantity' })` |
| `status` | Live region for advisory updates. | Label, if provided; status text is not normally its name. | `<div role="status" aria-label="Upload status">Done</div>` | `page.getByRole('status', { name: 'Upload status' })` |
| `strong` | Strongly important content. | No name; locate its text instead. | `<strong>Warning</strong>` | `page.getByRole('strong').filter({ hasText: 'Warning' })` |
| `subscript` | Subscript text. | No name; locate its text instead. | `<sub>2</sub>` | `page.getByRole('subscript').filter({ hasText: '2' })` |
| `superscript` | Superscript text. | No name; locate its text instead. | `<sup>2</sup>` | `page.getByRole('superscript').filter({ hasText: '2' })` |
| `switch` | On/off control. | Content or associated label, not its state. | `<button role="switch" aria-checked="false">Dark mode</button>` | `page.getByRole('switch', { name: 'Dark mode' })` |
| `tab` | Tab that selects a panel. | Content, such as the tab text. | `<div role="tablist"><button role="tab">Profile</button></div>` | `page.getByRole('tab', { name: 'Profile' })` |
| `table` | Non-interactive data table. | Label or associated `<caption>`, if provided. | `<table><caption>Prices</caption></table>` | `page.getByRole('table', { name: 'Prices' })` |
| `tablist` | Group of tabs. | Label, if provided. | `<div role="tablist" aria-label="Account"></div>` | `page.getByRole('tablist', { name: 'Account' })` |
| `tabpanel` | Panel associated with a tab. | Label, commonly the associated tab via `aria-labelledby`. | `<div role="tablist"><button id="profile-tab" role="tab">Profile</button></div><div role="tabpanel" aria-labelledby="profile-tab">Details</div>` | `page.getByRole('tabpanel', { name: 'Profile' })` |
| `term` | A term being defined. | No name; locate its text instead. | `<dl><dt>API</dt><dd>Interface</dd></dl>` | `page.getByRole('term').filter({ hasText: 'API' })` |
| `textbox` | Text input or textarea. | Label describing the field; a placeholder can be a fallback. | `<label>Email <input type="email"></label>` | `page.getByRole('textbox', { name: 'Email' })` |
| `time` | A date or time. | No name; locate its text instead. | `<time datetime="2026-12-28">December 28</time>` | `page.getByRole('time').filter({ hasText: 'December 28' })` |
| `timer` | Updating elapsed or remaining time display. | Label, if provided. | `<div role="timer" aria-label="Remaining">30 seconds</div>` | `page.getByRole('timer', { name: 'Remaining' })` |
| `toolbar` | Group of frequently used controls. | Label describing the toolbar. | `<div role="toolbar" aria-label="Formatting"></div>` | `page.getByRole('toolbar', { name: 'Formatting' })` |
| `tooltip` | Contextual help shown for another element. | Content may provide its name; tooltip text commonly describes its control. | `<div role="tooltip">Save changes</div>` | `page.getByRole('tooltip', { name: 'Save changes' })` |
| `tree` | Hierarchical tree widget. | Label describing the tree. | `<div role="tree" aria-label="Files"></div>` | `page.getByRole('tree', { name: 'Files' })` |
| `treegrid` | Interactive grid with hierarchical rows. | Label describing the tree grid. | `<div role="treegrid" aria-label="Folders"></div>` | `page.getByRole('treegrid', { name: 'Folders' })` |
| `treeitem` | Item in a tree. | Content, such as the item text. | `<div role="tree"><div role="treeitem">Documents</div></div>` | `page.getByRole('treeitem', { name: 'Documents' })` |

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

