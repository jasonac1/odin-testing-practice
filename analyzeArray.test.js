import analyzeArray from "./analyzeArray.js";

it("gets the correct length", () => {
    expect(analyzeArray([]).length).toEqual(0);
    expect(analyzeArray([1]).length).toEqual(1);
    expect(analyzeArray([1, 2, 3]).length).toEqual(3);
});

it("gets the correct average", () => {
    expect(analyzeArray([1]).average).toEqual(1);
    expect(analyzeArray([1, 2, 3]).average).toEqual(2);
    expect(analyzeArray([-1, -2, -3]).average).toEqual(-2);
});

it("gets the correct min", () => {
    expect(analyzeArray([1]).min).toEqual(1);
    expect(analyzeArray([1, 2, 3]).min).toEqual(1);
    expect(analyzeArray([-1, -2, -3]).min).toEqual(-3);
});

it("gets the correct max", () => {
    expect(analyzeArray([1]).max).toEqual(1);
    expect(analyzeArray([1, 2, 3]).max).toEqual(3);
    expect(analyzeArray([-1, -2, -3]).max).toEqual(-1);
});

it("handles empty arrays", () => {
    expect(analyzeArray([])).toEqual({
        average: null,
        min: null,
        max: null,
        length: 0,
    });
});
