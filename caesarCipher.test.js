import caesarCipher from "./caesarCipher.js";

it("shifts by n", () => {
    expect(caesarCipher("hello", 1)).toBe("ifmmp");
    expect(caesarCipher("abc", 3)).toBe("def");
});

it("shifts by -n", () => {
    expect(caesarCipher("ifmmp", -1)).toBe("hello");
});

it("wraps shifts", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("abc", 55)).toBe("def");
    expect(caesarCipher("abc", -3)).toBe("xyz");
});

it("preserves case", () => {
    expect(caesarCipher("HELLO", 3)).toBe("KHOOR");
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

it("preserves non alphabetic chars", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
    expect(caesarCipher("1234567890-=", 3)).toBe("1234567890-=");
});
