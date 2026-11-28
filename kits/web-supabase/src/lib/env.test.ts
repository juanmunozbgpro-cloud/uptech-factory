import { describe, expect, it } from "vitest";

describe("publicEnv", () => {
  it("rechaza una URL de Supabase inválida", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "no-es-url";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "x".repeat(30);
    const { publicEnv } = await import("./env");
    expect(() => publicEnv()).toThrow();
  });
});
