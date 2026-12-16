import reverseString from "./reverseString.js";

it("reverses the string", () => {
    const cases = {
        "hello": "olleh",
        "world": "dlrow",
        "Hello": "olleH",
        "tacocat": "tacocat",
    };

    for (const [k, v] of Object.entries(cases)) {
        expect(reverseString(k)).toBe(v);
    }
});
