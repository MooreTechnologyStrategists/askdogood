import { describe, expect, it } from "vitest";
import { dinners, grocery, quantity } from "./oneCart";

describe("One-Cart free week", () => {
  it("plans five separate dinners for both menus", () => {
    for (const main of ["chicken", "beans"] as const) {
      expect(dinners(main).map(d => d.day)).toEqual(["Sunday","Monday","Tuesday","Wednesday","Thursday"]);
    }
  });
  it("scales every item, preserves aisle order and combines repeat ingredients", () => {
    const two = grocery(dinners("chicken"),2);
    const four = grocery(dinners("chicken"),4);
    expect(four).toEqual(two.map(([n,a,u,g]) => [n,2*a,u,g]));
    expect(two.find(([name]) => name.includes("cabbage"))?.[1]).toBe(16);
    expect(two.find(([name]) => name.includes("collards"))?.[1]).toBe(16);
    expect(two.find(([name]) => name.includes("brown rice"))?.[1]).toBe(3);
  });
  it("swaps the main and keeps the rest of the cart consistent", () => {
    const beans = grocery(dinners("beans"),2);
    expect(beans.some(([n]) => n.includes("chicken"))).toBe(false);
    expect(beans.find(([n]) => n.includes("pinto"))?.[1]).toBe(5);
    expect(dinners("beans")[2].name).not.toContain("chicken");
    expect(quantity(3,"15-oz can")).toBe("3 15-oz cans");
  });
});
