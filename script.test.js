/*
const testedFunctions = require("./script.js");
const capitalize = testedFunctions.capitalize;
const reverseString = testedFunctions.reverseString;
const calculator = testedFunctions.calculator;
const ceasarCipher = testedFunctions.ceasarCipher;
const analyzeArray = testedFunctions.analyzeArray;
*/

import { capitalize, reverseString, calculator, ceasarCipher, analyzeArray } from "./script.js";

test("Capitalize first character", () => {
  expect(capitalize("some word")).toBe("Some word");
});

describe("Reverse strings", () => {
  test("Reverse the string with spaces", () => {
    expect(reverseString("Hello my man")).toBe("nam ym olleH");
  });

  test("Reverse one word", () => {
    expect(reverseString("MonkeyBrain")).toBe("niarByeknoM");
  });
});

describe("Calculator basic arithmetics", () => {
  test("Add", () => {
    expect(calculator.add(2, 10)).toBe(12);
  });

  test("Substract", () => {
    expect(calculator.substract(10, 2)).toBe(8);
  });

  test("Multiply", () => {
    expect(calculator.multiply(3, 4)).toBe(12);
  });

  test("Divide - floored", () => {
    expect(calculator.divide(10, 3)).toBe(3);
  });
});

describe("Ceasar Cipher - moving chars by shifter", () => {
  test("Only lower case letter", () => {
    expect(ceasarCipher("xyz", 3)).toBe("abc");
  });

  test("Case preservation", () => {
    expect(ceasarCipher("HeLLoZz", 3)).toBe("KhOOrCc");
  });

  test("Only characters from Alphabet", () => {
    expect(ceasarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

describe("Get properties from array of numbers", () => {
  const numbers = [1,8,3,4,2,6];

  test("Average", () => {
    expect(analyzeArray(numbers).average).toBe(4);
  });

  test("Min", () => {
    expect(analyzeArray(numbers).min).toBe(1);
  });

  test("Max", () => {
    expect(analyzeArray(numbers).max).toBe(8);
  });

  test("Length", () => {
    expect(analyzeArray(numbers).length).toBe(6);
  });

  test("Full Object", () => {
    expect(analyzeArray(numbers)).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    })
  });
})