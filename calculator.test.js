import calculator from "./calculator.js";

const inputs = [
    [1, 1],
    [0.1, 0.2],
    [Math.PI, Math.PI],
    [-1, 1],
    [1 / 2, 1 / 2],
];

it("adds two numbers", () => {
    inputs.forEach((pair) => {
        expect(calculator.add(pair[0], pair[1])).toBe(pair[0] + pair[1]);
    });
});

it("subtracts two numbers", () => {
    inputs.forEach((pair) => {
        expect(calculator.subtract(pair[0], pair[1])).toBe(pair[0] - pair[1]);
    });
});

it("multiplies two numbers", () => {
    inputs.forEach((pair) => {
        expect(calculator.multiply(pair[0], pair[1])).toBe(pair[0] * pair[1]);
    });
});

it("divides two numbers", () => {
    inputs.forEach((pair) => {
        expect(calculator.divide(pair[0], pair[1])).toBe(pair[0] / pair[1]);
    });

    expect(calculator.divide(1, 0)).toBe(1 / 0);
});
