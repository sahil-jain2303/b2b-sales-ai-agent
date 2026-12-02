import { describe, expect, it } from "vitest";
import { parseEnvironment } from "../src/config/env.js";

describe("environment configuration", () => {
  it("uses safe defaults when values are not provided", () => {
    expect(parseEnvironment({})).toEqual({
      NODE_ENV: "development",
      HOST: "127.0.0.1",
      PORT: 3000,
      LOG_LEVEL: "info",
    });
  });

  it("rejects invalid ports and unsupported environments", () => {
    expect(() => parseEnvironment({ PORT: "70000" })).toThrow();
    expect(() => parseEnvironment({ NODE_ENV: "local" })).toThrow();
  });
});
