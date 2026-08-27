import calculator from "./calculator";

test("adds two numbers", ()=>{
    expect(calculator.add(2,3)).toBe(5)
})