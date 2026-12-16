import { expect, expectTypeOf, it } from "vitest";
import type { Chain } from "viem";
import { baseSepolia } from "../../src/index.js";

it("exports Base Sepolia with a literal testnet ID and viem-compatible chain type", () => {
  expectTypeOf(baseSepolia).toExtend<Chain>();
  expectTypeOf(baseSepolia.id).toEqualTypeOf<84532>();
  expectTypeOf(baseSepolia.testnet).toEqualTypeOf<true>();
  expect(baseSepolia.id).toBe(84532);
  expect(baseSepolia.testnet).toBe(true);
  expect(baseSepolia.rpcUrls.default.http).toEqual(["https://sepolia.base.org"]);
});
