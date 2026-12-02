import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp, errorHandler } from "../src/app.js";

describe("API application", () => {
  it("reports process health", async () => {
    const response = await request(createApp()).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
  });

  it("does not expose internal errors to clients", async () => {
    const app = express();
    app.get("/test-error", (_request, _response, next) => {
      next(new Error("sensitive internal details"));
    });
    app.use(errorHandler);

    const response = await request(app).get("/test-error");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: {
        message: "Internal server error",
      },
    });
  });
});
