CSS locator:
note:
We recommend prioritizing user-visible locators like text or accessible role instead of using CSS that is tied to the implementation and could break when the page changes.

await page.locator('css=button').click();

Playwright augments standard CSS selectors in two ways:

CSS selectors pierce open shadow DOM.

Playwright adds custom pseudo-classes like :visible, :has-text(), :has(), :is(), :nth-match() and more.

CSS: matching by text

Playwright include a number of CSS pseudo-classes to match elements by their text content.

article:has-text("Playwright") - the :has-text() matches any element containing specified text somewhere inside, possibly in a child or a descendant element. Matching is case-insensitive, trims whitespace and searches for a substring.

For example, article:has-text("Playwright") matches <article><div>Playwright</div></article>.

Note that :has-text() should be used together with other CSS specifiers, otherwise it will match all the elements containing specified text, including the <body>.

// Wrong, will match many elements including <body>
await page.locator(':has-text("Playwright")').click();
// Correct, only matches the <article> element
await page.locator('article:has-text("Playwright")').click();

#nav-bar :text("Home") - the :text() pseudo-class matches the smallest element containing specified text. Matching is case-insensitive, trims whitespace and searches for a substring.

For example, this will find an element with text "Home" somewhere inside the #nav-bar element:

await page.locator('#nav-bar :text("Home")').click();

<div id="nav-bar">
    <div class="menu">
        <a href="/home">
            <span>Home</span>  <!-- Selected -->
        </a>
    </div>
</div>

Although the div, a, and span all contain the text "Home" through their descendants, Playwright selects the span because it is the smallest matching element.

await page.locator('#nav-bar :text("Home")').click(); 
/*
Clicks the <span>Home</span> element.
Because the span is inside a link, clicking it normally activates the link.
*/

Difference between :text() and :has-text()

<div class="container">
    <p>
        <span>Home</span>
    </p>
</div>

using:text

page.locator('div.container :text("Home")'); // Selects the <span>.

Using :has-text():

page.locator('div.container:has-text("Home")');

Selects the <div class="container">.


#nav-bar :text-is("Home") - the :text-is() pseudo-class matches the smallest element with exact text. Exact matching is case-sensitive, trims whitespace and searches for the full string.

For example, :text-is("Log") does not match <button>Log in</button> because <button> contains a single text node "Log in" that is not equal to "Log". However, :text-is("Log") matches <button> Log <span>in</span></button>, because <button> contains a text node " Log ".

Similarly, :text-is("Download") will not match <button>download</button> because it is case-sensitive.

#nav-bar :text-matches("reg?ex", "i") - the :text-matches() pseudo-class matches the smallest element with text content matching the JavaScript-like regex.

For example, :text-matches("Log\s*in", "i") matches <button>Login</button> and <button>log IN</button>.

Text matching always normalizes whitespace. For example, it turns multiple spaces into one, turns line breaks into spaces and ignores leading and trailing whitespace.

Input elements of the type button and submit are matched by their value instead of text content. For example, :text("Log in") matches <input type=button value="Log in">.

CSS: matching only visible elements

Playwright supports the :visible pseudo class in CSS selectors. For example, css=button matches all the buttons on the page, while css=button:visible only matches visible buttons. This is useful to distinguish elements that are very similar but differ in visibility.

Prefer the locator.visible() shortcut over the :visible pseudo-class.

Consider a page with two buttons, first invisible and second visible.

<button style='display: none'>Invisible</button>
<button>Visible</button>

This will find both buttons and throw a strictness violation error:

await page.locator('button').click();

This will only find a second button, because it is visible, and then click it.

await page.locator('button:visible').click();

CSS: elements that contain other elements:

The :has() pseudo-class is a CSS pseudo-class. It returns an element if any of the selectors passed as parameters relative to the :scope of the given element match at least one element.

Following snippet returns text content of an <article> element that has a <div class=promo> inside.

await page.locator('article:has(div.promo)').textContent();

CSS: elements matching one of the conditions:

Comma-separated list of CSS selectors will match all elements that can be selected by one of the selectors in that list.

// Clicks a <button> that has either a "Log in" or "Sign in" text.
await page.locator('button:has-text("Log in"), button:has-text("Sign in")').click();

CSS: matching elements based on layout

Layout selectors are deprecated and may be removed in the future. Matching based on layout may produce unexpected results. For example, a different element could be matched when layout changes by one pixel.

We recommend prioritizing user-visible locators instead.

Sometimes, it is hard to come up with a good selector to the target element when it lacks distinctive features. In this case, using Playwright layout CSS pseudo-classes could help. These can be combined with regular CSS to pinpoint one of the multiple choices.

For example, input:right-of(:text("Password")) matches an input field that is to the right of text "Password" - useful when the page has multiple inputs that are hard to distinguish between each other.

Note that layout pseudo-classes are useful in addition to something else, like input. If you use a layout pseudo-class alone, like :right-of(:text("Password")), most likely you'll get not the input you are looking for, but some empty element in between the text and the target input.

Layout pseudo-classes use bounding client rect to compute distance and relative position of the elements.

:right-of(div > button) - Matches elements that are to the right of any element matching the inner selector, at any vertical position.
:left-of(div > button) - Matches elements that are to the left of any element matching the inner selector, at any vertical position.
:above(div > button) - Matches elements that are above any of the elements matching the inner selector, at any horizontal position.
:below(div > button) - Matches elements that are below any of the elements matching the inner selector, at any horizontal position.
:near(div > button) - Matches elements that are near (within 50 CSS pixels) any of the elements matching the inner selector.

Note that resulting matches are sorted by their distance to the anchor element, so you can use locator.first() to pick the closest one. This is only useful if you have something like a list of similar elements, where the closest is obviously the right one. However, using locator.first() in other cases most likely won't work as expected - it will not target the element you are searching for, but some other element that happens to be the closest like a random empty <div>, or an element that is scrolled out and is not currently visible.

// Fill an input to the right of "Username".
await page.locator('input:right-of(:text("Username"))').fill('value');

// Click a button near the promo card.
await page.locator('button:near(.promo-card)').click();

// Click the radio input in the list closest to the "Label 3".
await page.locator('[type=radio]:left-of(:text("Label 3"))').first().click();

All layout pseudo-classes support optional maximum pixel distance as the last argument. For example button:near(:text("Username"), 120) matches a button that is at most 120 CSS pixels away from the element with the text "Username".

CSS: pick n-th match from the query result:

It is usually possible to distinguish elements by some attribute or text content, which is more resilient to page changes.

Sometimes page contains a number of similar elements, and it is hard to select a particular one. For example:

<section>
  <button>Buy</button>
</section>
<article>
  <div>
    <button>Buy</button>
  </div>
</article>
<div>
  <div>
    <button>Buy</button>
  </div>
</div>

In this case, :nth-match(:text("Buy"), 3) will select the third button from the snippet above. Note that index is one-based.

// Click the third "Buy" button
await page.locator(':nth-match(:text("Buy"), 3)').click();

:nth-match() is also useful to wait until a specified number of elements appear, using locator.waitFor().

// Wait until all three buttons are visible
await page.locator(':nth-match(:text("Buy"), 3)').waitFor();

Unlike :nth-child(), elements do not have to be siblings, they could be anywhere on the page. In the snippet above, all three buttons match :text("Buy") selector, and :nth-match() selects the third button.

N-th element locator

You can narrow down query to the n-th match using the nth= locator passing a zero-based index.

// Click first button
await page.locator('button').locator('nth=0').click();

// Click last button
await page.locator('button').locator('nth=-1').click();

Parent element locator:

When you need to target a parent element of some other element, most of the time you should locator.filter() by the child locator. For example, consider the following DOM structure:

<li><label>Hello</label></li>
<li><label>World</label></li>

If you'd like to target the parent <li> of a label with text "Hello", using locator.filter() works best:

const child = page.getByText('Hello');
const parent = page.getByRole('listitem').filter({ has: child });

Alternatively, if you cannot find a suitable locator for the parent element, use xpath=... Note that this method is not as reliable, because any changes to the DOM structure will break your tests. Prefer locator.filter() when possible.

const parent = page.getByText('Hello').locator('xpath=..');

//xpath= specifies the XPath selector.
.. means move one level upward in the DOM.
Therefore, it selects the parent <li> element.

Moving multiple levels upward
<div id="container">
    <section>
        <p>Hello</p>
    </section>
</div>

immediate parent:
const parent = page.getByText('Hello').locator('xpath=..');
Selects <section>.

Example 2: Grandparent

const grandparent = page.getByText('Hello').locator('xpath=../..');

Selects <div id="container">.

XPath locator:

warning:

We recommend prioritizing user-visible locators like text or accessible role instead of using XPath that is tied to the implementation and easily break when the page changes.

XPath locators are equivalent to calling Document.evaluate.

await page.locator('xpath=//button').click();

Note:
Any selector string starting with // or .. are assumed to be an xpath selector. For example, Playwright converts '//html/body' to 'xpath=//html/body'.

Note: XPath does not pierce shadow roots.

XPath union
Pipe operator (|) can be used to specify multiple selectors in XPath. It will match all elements that can be selected by one of the selectors in that list.

// Waits for either confirmation dialog or load spinner.

await page.locator(
    `//span[contains(@class, 'spinner__loading')]|//div[@id='confirmation']`
).waitFor();

Label to form control retargeting

Warning:
We recommend locating by label text instead of relying to label-to-control retargeting.

Targeted input actions in Playwright automatically distinguish between labels and controls, so you can target the label to perform an action on the associated control.

For example, consider the following DOM structure: <label for="password">Password:</label><input id="password" type="password">. You can target the label by its "Password" text using page.getByText(). However, the following actions will be performed on the input instead of the label:

locator.click() will click the label and automatically focus the input field;
locator.fill() will fill the input field;
locator.inputValue() will return the value of the input field;
locator.selectText() will select text in the input field;
locator.setInputFiles() will set files for the input field with type=file;
locator.selectOption() will select an option from the select box.
// Fill the input by targeting the label.
await page.getByText('Password').fill('secret');

However, other methods will target the label itself, for example expect(locator).toHaveText() will assert the text content of the label, not the input field.

// Fill the input by targeting the label.
await expect(page.locator('label')).toHaveText('Password');

Legacy text locator
warning
We recommend the modern text locator instead.

Legacy text locator matches elements that contain passed text.

await page.locator('text=Log in').click();

Legacy text locator has a few variations:

text=Log in - default matching is case-insensitive, trims whitespace and searches for a substring. For example, text=Log matches <button>Log in</button>.

await page.locator('text=Log in').click();

Legacy text locator
warning
We recommend the modern text locator instead.

Legacy text locator matches elements that contain passed text.

await page.locator('text=Log in').click();

Legacy text locator has a few variations:

text=Log in - default matching is case-insensitive, trims whitespace and searches for a substring. For example, text=Log matches <button>Log in</button>.

await page.locator('text=Log in').click();

text="Log in" - text body can be escaped with single or double quotes to search for a text node with exact content after trimming whitespace.

For example, text="Log" does not match <button>Log in</button> because <button> contains a single text node "Log in" that is not equal to "Log". However, text="Log" matches <button> Log <span>in</span></button>, because <button> contains a text node " Log ". This exact mode implies case-sensitive matching, so text="Download" will not match <button>download</button>.

Quoted body follows the usual escaping rules, e.g. use \" to escape double quote in a double-quoted string: text="foo\"bar".

await page.locator('text="Log in"').click();

/Log\s*in/i - body can be a JavaScript-like regex wrapped in / symbols. For example, text=/Log\s*in/i matches <button>Login</button> and <button>log IN</button>.

await page.locator('text=/Log\\s*in/i').click();

note
String selectors starting and ending with a quote (either " or ') are assumed to be a legacy text locators. For example, "Log in" is converted to text="Log in" internally.

note
Matching always normalizes whitespace. For example, it turns multiple spaces into one, turns line breaks into spaces and ignores leading and trailing whitespace.

note
Input elements of the type button and submit are matched by their value instead of text content. For example, text=Log in matches <input type=button value="Log in">.

id, data-testid, data-test-id, data-test selectors

warning
We recommend locating by test id instead.

Playwright supports shorthand for selecting elements using certain attributes. Currently, only the following attributes are supported:

id
data-testid
data-test-id
data-test

// Fill an input with the id "username"
await page.locator('id=username').fill('value');

// Click an element with data-test-id "submit"
await page.locator('data-test-id=submit').click();

Attribute selectors are not CSS selectors, so anything CSS-specific like :enabled is not supported. For more features, use a proper css selector, e.g. css=[data-test="login"]:enabled.

you cannot directly combine this shorthand with CSS pseudo-classes such as :enabled, :disabled, or :checked.

Incorrect syntax:
await page.locator('data-test=login:enabled').click();

Correct syntax using CSS:
await page.locator('css=[data-test="login"]:enabled').click();

or

page.locator('[data-test="login"]:enabled').click();

Chaining selectors:

warning
We recommend chaining locators instead.

Selectors defined as engine=body or in short-form can be combined with the >> token, e.g. selector1 >> selector2 >> selectors3. When selectors are chained, the next one is queried relative to the previous one's result.

For example,

css=article >> css=.bar > .baz >> css=span[attr=value]

document
    .querySelector('article')
    .querySelector('.bar > .baz')
    .querySelector('span[attr=value]');

    If a selector needs to include >> in the body, it should be escaped inside a string to not be confused with chaining separator, e.g. text="some >> text".

    What if >> is part of the actual text?

<div>
    <p>some >> text</p>
</div>

await page.locator('text="some >> text"').click();

Difference between >> and > in Playwright

The main difference is:

> is a CSS child combinator. It selects only direct children.
>> is a Playwright selector chaining operator. It can locate descendants at any depth and combine different selector engines.

Intermediate matches:

warning
We recommend filtering by another locator to locate elements that contain other elements.

By default, chained selectors resolve to an element queried by the last selector. A selector can be prefixed with * to capture elements that are queried by an intermediate selector.

For example, css=article >> text=Hello captures the element with the text Hello, and *css=article >> text=Hello (note the *) captures the article element that contains some element with the text Hello.

example:
<article id="article1">
    <h2>Welcome</h2>
    <p>Hello</p>
    <button>Read More</button>
</article>

<article id="article2">
    <h2>About Us</h2>
    <p>World</p>
    <button>Learn More</button>
</article>

Without * (Normal chaining)

const element = page.locator('css=article >> text=Hello');

Step-by-step
css=article finds both <article> elements.
>> searches inside those articles.
text=Hello finds the element containing "Hello".
Playwright returns the <p> element, because it is the final match.

Result:

<p>Hello</p>

With * (Intermediate match)

const element = page.locator('*css=article >> text=Hello');

Step-by-step:

*css=article tells Playwright to capture the matching article.
>> text=Hello checks whether the article contains an element matching "Hello".
Instead of returning <p>Hello</p>, Playwright returns the corresponding <article>.

Result:

<article id="article1">
    <h2>Welcome</h2>
    <p>Hello</p>
    <button>Read More</button>
</article>



