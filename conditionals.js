// ============================================================
// JavaScript Conditionals & Comparisons Lab
// Follow the README.md instructions for each task below.
// Fill in the TODOs, save the file, then run `npm test`.
// ============================================================

// ---------------------------------------------------------
// Task 1: Comparison Operators Basics
// ---------------------------------------------------------
const numA = 10;
const numB = "10";

// TODO: compare numA and numB with strict equality (===)
let strictEqual;

// TODO: compare numA and numB with loose equality (==)
let looseEqual;

// TODO: check whether numA is greater than 5
let isGreaterThanFive;

// ---------------------------------------------------------
// Task 2: Truthy & Falsy Values
// ---------------------------------------------------------
const emptyString = "";
const zeroValue = 0;
const nullValue = null;
const undefinedValue = undefined;
const nonEmptyString = "hello";

// TODO: build an object converting each value above to its boolean
// equivalent using Boolean(), e.g. { emptyString: Boolean(emptyString), ... }
const truthy = {};

// ---------------------------------------------------------
// Task 3: if/else Basics — Voting Age Checker
// ---------------------------------------------------------
const adultAge = 20;
const minorAge = 15;

// TODO: write an if/else that checks whether adultAge >= 18
// and assigns the result (true or false) to canVoteAdult
let canVoteAdult;

// TODO: write an if/else that checks whether minorAge >= 18
// and assigns the result (true or false) to canVoteMinor
let canVoteMinor;

// ---------------------------------------------------------
// Task 4: Chained else if — Grade Calculator
// ---------------------------------------------------------
const score = 82;

// TODO: use an if / else if / else chain to assign a letter grade:
// >= 90 -> "A", >= 80 -> "B", >= 70 -> "C", >= 60 -> "D", else -> "F"
let letterGrade;

// ---------------------------------------------------------
// Task 5: Logical Operators — Login Validator
// ---------------------------------------------------------
const hasUsername = true;
const hasPassword = false;

// TODO: canLogin should be true only if BOTH hasUsername and
// hasPassword are true (use &&)
let canLogin;

// TODO: needsHelp should be true if EITHER hasUsername or
// hasPassword is missing (use || and !)
let needsHelp;

// ---------------------------------------------------------
// Task 6: Ternary Operator — Even or Odd
// ---------------------------------------------------------
const number = 7;

// TODO: use a ternary operator to assign "even" or "odd" to parity
// based on whether number is evenly divisible by 2
let parity;

// ---------------------------------------------------------
// Task 7: Combining Comparisons — Range Check
// ---------------------------------------------------------
const temperature = 75;

// TODO: isComfortable should be true only if temperature is
// between 60 and 80, inclusive (use && to combine two comparisons)
let isComfortable;

// ---------------------------------------------------------
// Task 8: Mini Challenge — Ticket Price Calculator
// ---------------------------------------------------------
const age = 10;
const isStudent = true;

// TODO: use an if / else if / else chain to assign ticketPrice:
// age < 12          -> 5
// else if isStudent -> 8
// else              -> 12
let ticketPrice;

// ============================================================
// Do not edit below this line — this is how the tests check your work.
// ============================================================
module.exports = {
  numA,
  numB,
  strictEqual,
  looseEqual,
  isGreaterThanFive,
  truthy,
  adultAge,
  minorAge,
  canVoteAdult,
  canVoteMinor,
  score,
  letterGrade,
  hasUsername,
  hasPassword,
  canLogin,
  needsHelp,
  number,
  parity,
  temperature,
  isComfortable,
  age,
  isStudent,
  ticketPrice,
};
