const { expect } = require("chai");
const fs = require("fs");
const path = require("path");

const filePath = path.resolve(__dirname, "..", "conditionals.js");

describe("conditionals.js", () => {
  it("should be present", () => {
    const errorHint =
      "Make sure you created a file called 'conditionals.js' in the lab directory!";
    expect(fs.existsSync(filePath), errorHint).to.be.true;
  });

  if (!fs.existsSync(filePath)) {
    return;
  }

  const source = fs.readFileSync(filePath, "utf8");

  let exported = {};
  let loadError = null;
  try {
    delete require.cache[filePath];
    exported = require(filePath);
  } catch (e) {
    loadError = e;
  }

  it("should load without throwing an error", () => {
    const errorHint = loadError
      ? `conditionals.js threw an error when loaded: ${loadError.message}`
      : "";
    expect(loadError, errorHint).to.be.null;
  });

  describe("Task 1: Comparison Operators Basics", () => {
    it("uses === and == correctly", () => {
      expect(
        exported.strictEqual,
        "strictEqual should be false — 10 === '10' compares value AND type"
      ).to.equal(false);
      expect(
        exported.looseEqual,
        "looseEqual should be true — 10 == '10' coerces types before comparing"
      ).to.equal(true);
      expect(exported.isGreaterThanFive).to.equal(true);
    });
  });

  describe("Task 2: Truthy & Falsy Values", () => {
    it("converts each sample value to its correct boolean", () => {
      expect(exported.truthy.emptyString, "'' is falsy").to.equal(false);
      expect(exported.truthy.zeroValue, "0 is falsy").to.equal(false);
      expect(exported.truthy.nullValue, "null is falsy").to.equal(false);
      expect(
        exported.truthy.undefinedValue,
        "undefined is falsy"
      ).to.equal(false);
      expect(
        exported.truthy.nonEmptyString,
        "a non-empty string is truthy"
      ).to.equal(true);
    });
  });

  describe("Task 3: if/else Basics — Voting Age Checker", () => {
    it("uses an if/else statement", () => {
      expect(source, "use an if statement somewhere").to.match(/\bif\s*\(/);
      expect(source, "use an else somewhere").to.match(/\belse\b/);
    });

    it("evaluates both branches correctly", () => {
      expect(
        exported.canVoteAdult,
        "adultAge (20) is >= 18, so canVoteAdult should be true"
      ).to.equal(true);
      expect(
        exported.canVoteMinor,
        "minorAge (15) is < 18, so canVoteMinor should be false"
      ).to.equal(false);
    });
  });

  describe("Task 4: Chained else if — Grade Calculator", () => {
    it("uses an else if chain", () => {
      expect(source, "use an else if chain somewhere").to.match(
        /\belse\s+if\s*\(/
      );
    });

    it("assigns the correct letter grade", () => {
      expect(
        exported.letterGrade,
        "a score of 82 should map to letter grade 'B'"
      ).to.equal("B");
    });
  });

  describe("Task 5: Logical Operators — Login Validator", () => {
    it("uses && and || in the source", () => {
      expect(source, "use && somewhere").to.match(/&&/);
      expect(source, "use || somewhere").to.match(/\|\|/);
    });

    it("evaluates canLogin and needsHelp correctly", () => {
      expect(
        exported.canLogin,
        "hasPassword is false, so canLogin should be false"
      ).to.equal(false);
      expect(
        exported.needsHelp,
        "hasPassword is missing, so needsHelp should be true"
      ).to.equal(true);
    });
  });

  describe("Task 6: Ternary Operator — Even or Odd", () => {
    it("uses a ternary operator", () => {
      expect(source, "use a ternary (?:) somewhere for parity").to.match(
        /\?[^:]*:/
      );
    });

    it("assigns the correct parity", () => {
      expect(exported.parity, "7 is odd").to.equal("odd");
    });
  });

  describe("Task 7: Combining Comparisons — Range Check", () => {
    it("evaluates isComfortable correctly", () => {
      expect(
        exported.isComfortable,
        "75 is between 60 and 80, so isComfortable should be true"
      ).to.equal(true);
    });
  });

  describe("Task 8: Mini Challenge — Ticket Price Calculator", () => {
    it("assigns the correct ticketPrice", () => {
      expect(
        exported.ticketPrice,
        "age 10 is under 12, so ticketPrice should be 5 regardless of isStudent"
      ).to.equal(5);
    });
  });
});
