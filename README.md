# JavaScript Conditionals & Comparisons Lab

## Learning Goals

- Distinguish `===` (strict equality) from `==` (loose equality)
- Recognize truthy and falsy values
- Write `if`/`else` and `else if` chains to branch logic
- Combine conditions with `&&`, `||`, and `!`
- Use the ternary operator for compact conditionals

## Introduction

In [Lab 1](../Lab%201) you learned how to declare and hold onto values. Now
it's time to make decisions based on those values. Every non-trivial program
needs to branch: "if this is true, do one thing; otherwise, do another."
That's what conditionals and comparison operators are for.

Just like last time, you'll edit a single file — this time `conditionals.js`
— filling in the `TODO`s, then run the tests to see what's working.

## Getting Started

1. Run `npm install` to install the testing dependencies.
2. Open `conditionals.js`. You'll see eight tasks, each with input values
   already declared for you — your job is to write the conditional logic
   that computes the correct output.
3. Run `npm test` after each task to check your work.
4. Don't edit anything below the `module.exports` line.

## Task 1: Comparison Operators Basics

JavaScript has two kinds of equality checks:

- `===` (strict equality) compares value **and** type — no conversion.
- `==` (loose equality) converts types before comparing, which can cause
  surprising results.

Given `const numA = 10;` and `const numB = "10";`:

- Assign `strictEqual` the result of `numA === numB`.
- Assign `looseEqual` the result of `numA == numB`.
- Assign `isGreaterThanFive` the result of `numA > 5`.

Think about why `strictEqual` and `looseEqual` come out differently even
though `numA` and `numB` "look the same."

## Task 2: Truthy & Falsy Values

Every value in JavaScript is either "truthy" or "falsy" when used in a
boolean context. The falsy values are: `false`, `0`, `""`, `null`,
`undefined`, and `NaN`. Everything else is truthy.

Given the five sample values already declared, build a `truthy` object that
converts each one to its boolean equivalent using `Boolean()`:

```javascript
const truthy = {
  emptyString: Boolean(emptyString),
  // ...and so on for the rest
};
```

## Task 3: if/else Basics — Voting Age Checker

An `if`/`else` statement runs one block of code or another, depending on a
condition:

```javascript
if (condition) {
  // runs when condition is true
} else {
  // runs when condition is false
}
```

Given `adultAge = 20` and `minorAge = 15`:

- Write an `if`/`else` that checks `adultAge >= 18` and assigns the result
  (`true` or `false`) to `canVoteAdult`.
- Do the same for `minorAge`, assigning to `canVoteMinor`.

## Task 4: Chained else if — Grade Calculator

When you have more than two branches, chain `else if`:

```javascript
if (condition1) {
  // ...
} else if (condition2) {
  // ...
} else {
  // ...
}
```

Given `const score = 82;`, assign `letterGrade` using this scale:

- `>= 90` → `"A"`
- `>= 80` → `"B"`
- `>= 70` → `"C"`
- `>= 60` → `"D"`
- anything else → `"F"`

## Task 5: Logical Operators — Login Validator

Combine multiple conditions with `&&` (and), `||` (or), and `!` (not).

Given `hasUsername = true` and `hasPassword = false`:

- Assign `canLogin` the result of checking that **both** `hasUsername` and
  `hasPassword` are true (use `&&`).
- Assign `needsHelp` the result of checking that **either** is missing (use
  `||` and `!`).

## Task 6: Ternary Operator — Even or Odd

The ternary operator (`condition ? valueIfTrue : valueIfFalse`) is a compact
way to write a simple `if`/`else` that produces a value.

Given `const number = 7;`, use a ternary to assign `parity` to either
`"even"` or `"odd"`, based on whether `number % 2 === 0`.

## Task 7: Combining Comparisons — Range Check

You can combine two comparisons with `&&` to check whether a value falls
within a range.

Given `const temperature = 75;`, assign `isComfortable` to `true` only if
`temperature` is between `60` and `80`, inclusive.

## Task 8: Mini Challenge — Ticket Price Calculator

Combine everything you've learned. Given `const age = 10;` and
`const isStudent = true;`, use an `if`/`else if`/`else` chain to assign
`ticketPrice`:

- `age < 12` → `5`
- else if `isStudent` → `8`
- else → `12`

Notice that a 10-year-old should get the child price of `5`, **even though**
`isStudent` is `true` — the first matching condition wins, and later
conditions are never checked.

## Running the Tests

Once you've filled in all eight tasks, run:

```
npm test
```

Each failing test tells you which task and which expectation didn't match.
Fix one at a time and re-run until everything passes.

## Conclusion

You've now practiced the core building block of program logic: making
decisions. Comparison operators, truthy/falsy values, `if`/`else` chains,
logical operators, and ternaries all show up constantly — especially once
you start writing functions and looping over data, which is where we're
headed next.
