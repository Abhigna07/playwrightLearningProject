The GenericAssertions class provides assertion methods that can be used to make assertions about any values in the tests. A new instance of GenericAssertions is created by calling expect():

```typescript
import { test, expect } from '@playwright/test';

test('assert a value', async ({ page }) => {
  const value = 1;
  expect(value).toBe(2);
});
```

**Methods**

**any**

expect.any() matches any **object instance** created from the constructor or a corresponding **primitive type**. Use it inside expect(value).toEqual() to perform pattern matching.

```typescript
// Match instance of a class.
class Example {}
expect(new Example()).toEqual(expect.any(Example));

// Match any number.
expect({ prop: 1 }).toEqual({ prop: expect.any(Number) });

// Match any string.
expect('abc').toEqual(expect.any(String));

//or 
expect({
  age: 25,
  name: "Abhigna",
  active: true,
  createdAt: new Date(),
}).toEqual({
  age: expect.any(Number),
  name: expect.any(String),
  active: expect.any(Boolean),
  createdAt: expect.any(Date),
});
//or

const mixed: [string, number] = ['a', 1];

expect(mixed).toEqual([
  expect.any(String),
  expect.any(Number),
]);
```

**Arguments**

- **`constructor`** — `Function`
  - Specifies the constructor or type to match.
  - It can be a custom class, such as `ExampleClass`.
  - It can be a primitive boxed type, such as `Number`, `String`, or `Boolean`.
  - It checks the value's type and not a specific value.

> [!NOTE]
> The keys in the expected object must match the keys in `user`. For example, use `age`, not `years`.

**anything**

expect.anything() matches everything except null and undefined. Use it inside expect(value).toEqual() to perform pattern matching.

**Usage**

```typescript
const value = { prop: 1 };
expect(value).toEqual({ prop: expect.anything() });
expect(value).not.toEqual({ otherProp: expect.anything() });

//or

const user = {
  name: "Alex",
  age: 25,
};

// Passes: name and age are neither null nor undefined
expect(user).toEqual({
  name: expect.anything(),
  age: expect.anything(),
});

// Passes: null does not match expect.anything()
expect({ name: null }).not.toEqual({
  name: expect.anything(),
});
```
> [!NOTE]
> The keys in the expected object must match the keys in `user`. For example, use `age`, not `years`.

**arrayContaining**

expect.arrayContaining() matches an array that contains all of the elements in the expected array, in any order. Note that received array may be a superset of the expected array and contain some extra elements.

Use this method inside expect(value).toEqual() to perform pattern matching.

**Usage**

```typescript
expect([1, 2, 3]).toEqual(expect.arrayContaining([3, 1]));
expect([1, 2, 3]).not.toEqual(expect.arrayContaining([1, 4]));
```

**Arguments**

- **`expected`** — `Array<Object>`
  - An array of elements expected in the received array.
  - All expected elements must be present, but their order does not matter.
  - The received array may contain additional elements.

**arrayOf**

expect.arrayOf() matches array of objects created from the constructor or a corresponding primitive type. Use it inside expect(value).toEqual() to perform pattern matching.

**Usage**

```typescript
// Match instance of a class.
class Example {}
expect([new Example(), new Example()]).toEqual(expect.arrayOf(Example));

// Match any string.
expect(['a', 'b', 'c']).toEqual(expect.arrayOf(String));
//or
const mixed: [string, number] = ['a', 1];

expect(mixed).toEqual(expect.arrayOf(String)); // Fails: 1 is a number
```
**Arguments**

- **`constructor`** — `Function`
  - Specifies the expected type of each array element.
  - It can be a custom class, such as `ExampleClass`.
  - It can be a primitive boxed type, such as `Number`, `String`, or `Boolean`.

**closeTo**

Compares floating point numbers for approximate equality. Use this method inside expect(value).toEqual() to perform pattern matching. When just comparing two numbers, prefer expect(value).toBeCloseTo().

**Usage**

```typescript
//// 0.30000000000000004
expect({ prop: 0.1 + 0.2 }).not.toEqual({ prop: 0.3 });
expect({ prop: 0.1 + 0.2 }).toEqual({ prop: expect.closeTo(0.3, 5) });
```

**Arguments**

- **`expected`** — `number`
  - The number to compare against.
- **`numDigits`** — `number` (optional)
  - Controls the precision of the comparison; defaults to `2`.
  - The absolute difference must be less than `0.5 * 10 ** -numDigits`.

**objectContaining**

expect.objectContaining() matches an object that contains and matches all of the properties in the expected object. Note that received object may be a superset of the expected object and contain some extra properties.

Use this method inside expect(value).toEqual() to perform pattern matching. Object properties can be matchers to further relax the expectation. See examples.

**Usage**

```typescript
// Assert some of the properties.
expect({ foo: 1, bar: 2 }).toEqual(expect.objectContaining({ foo: 1 }));

// Matchers can be used on the properties as well.
expect({ foo: 1, bar: 2 }).toEqual(expect.objectContaining({ bar: expect.any(Number) }));

// Complex matching of sub-properties.
expect({
  list: [1, 2, 3],
  obj: { prop: 'Hello world!', another: 'some other value' },
  extra: 'extra',
}).toEqual(expect.objectContaining({
  list: expect.arrayContaining([2, 3]),
  obj: expect.objectContaining({ prop: expect.stringContaining('Hello') }),
}));
```
**Arguments**

- **`expected`** — `Object`
  - Specifies the properties and values to match in the received object.
  - All specified properties must match; the received object may have extra properties.
  - Property values can also use matchers such as `expect.any(Number)`.

**stringContaining**

expect.stringContaining() matches a string that contains the expected substring. Use this method inside expect(value).toEqual() to perform pattern matching.

**Usage**

```typescript
expect('Hello world!').toEqual(expect.stringContaining('Hello'));
```

**Arguments**

- **`expected`** — `string`
  - The substring that must appear in the received string.
  - Matching is case-sensitive.

**stringMatching**

expect.stringMatching() matches a received string that in turn matches the expected pattern. Use this method inside expect(value).toEqual() to perform pattern matching.

**Usage**


```typescript
expect('123ms').toEqual(expect.stringMatching(/\d+m?s/));

// Inside another matcher.
expect({
  status: 'passed',
  time: '123ms',
}).toEqual({
  status: expect.stringMatching(/passed|failed/),
  time: expect.stringMatching(/\d+m?s/),
});
```

**Arguments**

- **`expected`** — `string | RegExp`
  - The string or regular expression pattern to match against the received string.
  - A string pattern is interpreted as a regular expression.

**toBe**

Compares value with expected by calling Object.is. This method compares objects by reference instead of their contents, similarly to the strict equality operator ===.

**Usage**

```typescript
const value = { prop: 1 };
expect(value).toBe(value);
expect(value).not.toBe({});
expect(value.prop).toBe(1);
```

**Arguments**

- **`expected`** — `Object`
  - The value to compare with the received value using `Object.is`.
  - Objects are compared by reference, not by their contents.

**toBeCloseTo**

Compares floating point numbers for approximate equality. Use this method instead of expect(value).toBe() when comparing floating point numbers.

**Usage**

```typescript
expect(0.1 + 0.2).not.toBe(0.3);
expect(0.1 + 0.2).toBeCloseTo(0.3, 5);
```

**Arguments**

- **`expected`** — `number`
  - The number to compare against.
- **`numDigits`** — `number` (optional)
  - Controls the precision of the comparison; defaults to `2`.
  - The absolute difference must be less than `0.5 * 10 ** -numDigits`.

**toBeDefined**

Ensures that value is not undefined.

**Usage**

```typescript
const value = null;
expect(value).toBeDefined();
```

**toBeFalsy**

Ensures that value is false in a boolean context, one of false, 0, '', null, undefined or NaN. Use this method when you don't care about the specific value.

**Usage**

```typescript
const value = null;
expect(value).toBeFalsy();
```

**toBeGreaterThan**

Ensures that value > expected for number or big integer values.

**Usage**

```typescript
const value = 42;
expect(value).toBeGreaterThan(1);
```

**Arguments**

- **`expected`** — `number | bigint`
  - The value to compare against.
  - The received value must be greater than this value.

**toBeGreaterThanOrEqual**

Ensures that value >= expected for number or big integer values.

**Usage**

```typescript
const value = 42;
expect(value).toBeGreaterThanOrEqual(42);
```

**Arguments**

- **`expected`** — `number | bigint`
  - The value to compare against.
  - The received value must be greater than or equal to this value.

**toBeInstanceOf**

Ensures that value is an instance of a class. Uses instanceof operator.

**Usage**

```typescript
expect(page).toBeInstanceOf(Page);

class Example {}
expect(new Example()).toBeInstanceOf(Example);
```

**Arguments**

- **`expected`** — `Function`
  - The class or constructor function to check against.
  - The received value must be an instance of it according to `instanceof`.

**toBeLessThan**

Ensures that value < expected for number or big integer values.

**Usage**

```typescript
const value = 42;
expect(value).toBeLessThan(100);
```

**Arguments**

- **`expected`** — `number | bigint`
  - The value to compare against.
  - The received value must be less than this value.

**toBeLessThanOrEqual**

Ensures that value <= expected for number or big integer values.

**Usage**

```typescript
const value = 42;
expect(value).toBeLessThanOrEqual(42);
```

**Arguments**

- **`expected`** — `number | bigint`
  - The value to compare against.
  - The received value must be less than or equal to this value.

**toBeNaN**
Ensures that value is NaN.

**Usage**

```typescript
const value = NaN;
expect(value).toBeNaN();
```

**toBeNull**

Ensures that value is null.

**Usage**

```typescript
const value = null;
expect(value).toBeNull();
```

**toBeTruthy**

Ensures that value is true in a boolean context, anything but false, 0, '', null, undefined or NaN. Use this method when you don't care about the specific value.

**Usage**

```typescript
const value = { example: 'value' };
expect(value).toBeTruthy();
```

**toBeUndefined**

Ensures that value is undefined.

**Usage**


```typescript
const value = undefined;
expect(value).toBeUndefined();
```

**toContain(expected)**

Ensures that string value contains an expected substring. Comparison is case-sensitive.

**Usage**

```typescript
const value = 'Hello, World';
expect(value).toContain('World');
expect(value).toContain(',');
```

**Arguments**

- **`expected`** — `string`
  - The substring that must appear in the received string.
  - Matching is case-sensitive.

**toContain(expected)**

Ensures that value is an Array or Set and contains an expected item.

**Usage**

```typescript
const value = [1, 2, 3];
expect(value).toContain(2);
expect(new Set(value)).toContain(2);
```
**toContainEqual**

Ensures that value is an Array or Set and contains an item equal to the expected.

For objects, this method recursively checks equality of all fields, rather than comparing objects by reference as performed by expect(value).toContain().

For primitive values, this method is equivalent to expect(value).toContain().

**Usage**

```typescript
const value = [
  { example: 1 },
  { another: 2 },
  { more: 3 },
];
expect(value).toContainEqual({ another: 2 });
expect(new Set(value)).toContainEqual({ another: 2 });
```

```typescript
const user = { name: 'Alex' };
const users = [user];

expect(users).toContain(user);                  // Passes: same object
expect(users).toContain({ name: 'Alex' });      // Fails: different object
expect(users).toContainEqual({ name: 'Alex' }); // Passes: same contents
```

**toEqual**

Compares contents of the value with contents of expected, performing "deep equality" check.

For objects, this method recursively checks equality of all fields, rather than comparing objects by reference as performed by expect(value).toBe().

For primitive values, this method is equivalent to expect(value).toBe().

**Usage**

```typescript
const value = { prop: 1 };
expect(value).toEqual({ prop: 1 });
```

**Non-strict equality**

expect(value).toEqual() performs deep equality check that compares contents of the received and expected values. To ensure two objects reference the same instance, use expect(value).toBe() instead.

```typescript
const user = { name: 'Alex' };
const anotherUser = { name: 'Alex' };
const sameUser = user;

expect(user).toEqual(anotherUser); // Passes: same contents
expect(user).not.toBe(anotherUser); // Passes: different instances
expect(user).toBe(sameUser); // Passes: same instance
```

**deep equality and === are both not same?**

**ANS:** No. For objects and arrays:

=== checks whether they are the same instance.
Deep equality compares their contents, including nested values.

```typescript
const a = { name: 'Alex' };
const b = { name: 'Alex' };

console.log(a === b);     // false: different objects
expect(a).toEqual(b);     // passes: same contents
```

`toEqual()` ignores properties with `undefined` values, treats sparse array slots like `undefined` items, and does not require object types to match. For stricter matching, use `toStrictEqual()`.

```typescript
// Undefined property
expect({ name: 'Alex', age: undefined }).toEqual({ name: 'Alex' });
expect({ name: 'Alex', age: undefined }).not.toStrictEqual({ name: 'Alex' });

// Sparse array slot versus an undefined item
expect(new Array(1)).toEqual([undefined]);// An array with one empty slot
expect(new Array(1)).not.toStrictEqual([undefined]);// An array with one slot containing undefined
expect(new Array(1)).toStrictEqual(new Array(1)); // Passes

// Class instance versus a plain object
class User {
  name = 'Alex';
}

expect(new User()).toEqual({ name: 'Alex' });
expect(new User()).not.toStrictEqual({ name: 'Alex' });
expect(new User()).toStrictEqual(new User()); // Passes
```
**what is difference between toStrictEqual and ToBe() ?**

- toBe() checks whether two objects are the same instance.
- toStrictEqual() compares their contents and types, even if they’re separate instances.

```typescript
const a = { name: 'Alex' };
const b = { name: 'Alex' };

expect(a).toStrictEqual(b); // Passes: same contents and type
expect(a).not.toBe(b);      // Passes: different instances

const c = a;
expect(a).toBe(c);         // Passes: same instance
```
**Pattern matching**

expect(value).toEqual() can be also used to perform pattern matching on objects, arrays and primitive types, with the help of the following matchers:

expect(value).any()
expect(value).anything()
expect(value).arrayContaining()
expect(value).arrayOf()
expect(value).closeTo()
expect(value).objectContaining()
expect(value).stringContaining()
expect(value).stringMatching()

Here is an example that asserts some of the values inside a complex object:

```typescript
expect({
  list: [1, 2, 3],
  obj: { prop: 'Hello world!', another: 'some other value' },
  extra: 'extra',
}).toEqual(expect.objectContaining({
  list: expect.arrayContaining([2, 3]),
  obj: expect.objectContaining({ prop: expect.stringContaining('Hello') }),
}));
```

**Arguments**

- **`expected`** — `Object`
  - The value or pattern to compare with the received value.
  - Matchers can be used inside the expected value to check selected contents.

**toHaveLength**

Ensures that value has a .length property equal to expected. Useful for arrays and strings.

**Usage**

```typescript
expect('Hello, World').toHaveLength(12);
expect([1, 2, 3]).toHaveLength(3);
```
**Arguments**

- **`expected`** — `number`
  - The expected value of the received value's `length` property.
  - For example, it can specify the length of a string or the number of array elements.

**toHaveProperty**

Ensures that property at provided keyPath exists on the object and optionally checks that property is equal to the expected. Equality is checked recursively, similarly to expect(value).toEqual().

**Usage**

```typescript
const value = {
  a: {
    b: [42],
  },
  c: true,
};
expect(value).toHaveProperty('a.b');
expect(value).toHaveProperty('a.b', [42]);
expect(value).toHaveProperty('a.b[0]', 42);
expect(value).toHaveProperty('c');
expect(value).toHaveProperty('c', true);
```

**Arguments**

- **`keyPath`** — `string`
  - The path to the property being checked.
  - Use dot notation, such as `a.b`, for nested properties.
  - Use indexed notation, such as `a[2]`, for array items.
- **`expected`** — `Object` (optional)
  - The expected value of the property.
  - If provided, it is compared recursively with the property's value.

**toMatch**

Ensures that string value matches a regular expression.

**Usage**

```typescript
const value = 'Is 42 enough?';
expect(value).toMatch(/Is \d+ enough/);
```

**Arguments**

- **`expected`** — `RegExp | string`
  - A regular expression pattern or substring to match against the received string.
  - A string argument is treated as a literal substring.

**toMatchObject**

Compares contents of the value with contents of expected, performing "deep equality" check. Allows extra properties to be present in the value, unlike expect(value).toEqual(), so you can check just a subset of object properties.

When comparing arrays, the number of items must match, and each item is checked recursively.

**Usage**

```typescript
const value = {
  a: 1,
  b: 2,
  c: true,
};
expect(value).toMatchObject({ a: 1, c: true });
expect(value).toMatchObject({ b: 2, c: true });

expect([{ a: 1, b: 2 }]).toMatchObject([{ a: 1 }]);
```

**Arguments**

- **`expected`** — `Object | Array`
  - The expected properties and values to match against the received value.
  - Received objects may contain extra properties.
  - When comparing arrays, their lengths must match.

toMatchObject() checks only the properties you specify. The actual object can have extra properties.

```typescript
const user = {
  name: 'Alex',
  age: 25,
  address: { city: 'London', zip: '12345' },
};

expect(user).toMatchObject({
  name: 'Alex',
  address: { city: 'London' },
}); // Passes: extra properties are allowed

```

By contrast, toEqual() expects the full object to match:

```typescript
expect(user).toEqual({ name: 'Alex' }); // Fails: age and address are extra
```

**toStrictEqual**

Compares contents of the value with contents of expected and their types.

Differences from expect(value).toEqual():

- Keys with undefined properties are checked. For example, { a: undefined, b: 2 } does not match { b: 2 }.
- Array sparseness is checked. For example, [, 1] does not match [undefined, 1].
- Object types are checked to be equal. For example, a class instance with fields a and b will not equal a literal object with fields a and b.

```typescript
// Undefined property versus a missing property
expect({ a: undefined, b: 2 }).toEqual({ b: 2 });
expect({ a: undefined, b: 2 }).not.toStrictEqual({ b: 2 });
expect({ a: undefined, b: 2 }).toStrictEqual({ a: undefined, b: 2 });
// Passes

// Empty array slot versus an undefined item
expect([, 1]).toEqual([undefined, 1]);
expect([, 1]).not.toStrictEqual([undefined, 1]);
expect([, 1]).toStrictEqual([, 1]); // Passes

// Class instance versus a plain object
class Example {
  a = 1;
  b = 2;
}

expect(new Example()).toEqual({ a: 1, b: 2 });
expect(new Example()).not.toStrictEqual({ a: 1, b: 2 });
expect(new Example()).toStrictEqual(new Example()); // Passes
```

**usage:**

```typescript
const value = { prop: 1 };
expect(value).toStrictEqual({ prop: 1 });

```

**Arguments**

- **`expected`** — `Object`
  - The value to compare with the received value.
  - The comparison checks contents and types, including undefined properties and sparse array slots.

**toThrow**

Calls the function and ensures it throws an error.

Optionally compares the error with expected. Allowed expected values:

- Regular expression - error message should match the pattern.
- String - error message should include the substring.
- Error object - error message should be equal to the message property of the object.
- Error class - error object should be an instance of the class.

**Usage**

```typescript
const throwError = () => {
  throw new TypeError('Invalid input');
};

expect(throwError).toThrow();                           // Any thrown error
expect(throwError).toThrow(/Invalid/);                  // Regular expression
expect(throwError).toThrow('input');                    // Message substring
expect(throwError).toThrow(new Error('Invalid input')); // Exact error message
expect(throwError).toThrow(TypeError);                  // Error class
```

**Arguments**

- **`expected`** — `Object` (optional)
  - Specifies the expected error message, pattern, error object, or error class.
  - If omitted, the assertion only checks that the function throws.

**toThrowError**

An alias for expect(value).toThrow().

**Usage**

```typescript
expect(() => {
  throw new Error('Something bad');
}).toThrowError();

expect(() => {
  throw new Error('Invalid input');
}).toThrowError('Invalid input');
```

**Arguments**

- **`expected`** — `Object` (optional)
  - Specifies the expected error message, pattern, error object, or error class.
  - If omitted, the assertion only checks that the function throws.

**not**

Makes the assertion check for the opposite condition.

**Usage**

For example, the following code passes:

```typescript
const value = 1;
expect(value).not.toBe(2);
```

**Type**

- GenericAssertions

**rejects**

Use .rejects to unwrap the reason of a rejected promise so any other matcher can be chained. If the promise is fulfilled the assertion fails.

For example, this code tests that the promise rejects with reason 'octopus':

```typescript
test('rejects to octopus', async () => {
  await expect(Promise.reject(new Error('octopus'))).rejects.toThrow('octopus');
});
```
**Usage**

```typescript
expect(value).rejects
```
**Type**
- GenericAssertions

**resolves**

Use resolves to unwrap the value of a fulfilled promise so any other matcher can be chained. If the promise is rejected the assertion fails.

For example, this code tests that the promise resolves and that the resulting value is 'lemon':

```typescript
test('resolves to lemon', async () => {
  await expect(Promise.resolve('lemon')).resolves.toBe('lemon');
});
```

**Usage**

```typescript
expect(value).resolves
```
**Type**
- GenericAssertions

## Interview quick reference: equality

| Comparison or matcher | How it compares | Example |
| --- | --- | --- |
| `===` | Objects and arrays by reference; primitives by value. | `{ a: 1 } === { a: 1 }` is `false`. |
| `toBe()` | Uses `Object.is`; objects and arrays must be the same instance. | `expect(a).toBe(a)` passes. |
| `toEqual()` | Deep equality: compares nested contents, with non-strict handling of undefined properties and sparse arrays. | `expect({ a: 1 }).toEqual({ a: 1 })` passes. |
| `toStrictEqual()` | Deep equality that also checks object types, undefined properties, and sparse array slots. | `expect({ a: undefined }).not.toStrictEqual({})` passes. |
| `toContain()` | For array items, compares objects by reference; for strings, checks for a substring. | `expect([a]).toContain(a)` passes. |
| `toContainEqual()` | Checks whether an array or iterable contains a deeply equal item. | `expect([{ a: 1 }]).toContainEqual({ a: 1 })` passes. |
| `toMatchObject()` | Deeply matches the specified properties; extra object properties are allowed. Arrays must have matching lengths. | `expect({ a: 1, b: 2 }).toMatchObject({ a: 1 })` passes. |
| `toHaveProperty()` | Checks a property path and, if an expected value is provided, compares it using deep equality. | `expect({ a: { b: 1 } }).toHaveProperty('a', { b: 1 })` passes. |
| `objectContaining()` / `arrayContaining()` | Match a subset of properties or array elements inside an assertion such as `toEqual()`. | `expect({ a: 1, b: 2 }).toEqual(expect.objectContaining({ a: 1 }))` passes. |

> [!NOTE]
> `toBe()` uses `Object.is`, not `===`: `Object.is(NaN, NaN)` is `true`, and `Object.is(0, -0)` is `false`.

