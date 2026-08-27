import capitalize from "./capitalize";

test("capitalizes the first character", () => {
  expect(capitalize("hello")).toBe("Hello");
});