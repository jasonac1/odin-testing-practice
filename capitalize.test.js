import capitalize from "./capitalize.js";

it("capitalizes the first letter", () => {
    const cases = {
        "hello": "Hello",
        "world": "World",
        "joe": "Joe",
        "Joe": "Joe",
        "ALL CAPS": "ALL CAPS",
        "pascalCase": "PascalCase",
    };

    for (const [k, v] of Object.entries(cases)) {
        expect(capitalize(k)).toBe(v);
    }
});
