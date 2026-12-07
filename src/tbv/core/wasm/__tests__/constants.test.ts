import * as engine from "@babylonlabs-io/babylon-tbv-rust-wasm";
import { describe, expect, it } from "vitest";

import { TAP_INTERNAL_KEY, tapInternalPubkey } from "../constants";

// Differential source of truth: the engine's own constants, from the published
// engine package this SDK pins as its peer. That is the code consumers install
// next to the SDK.

describe("WASM-free protocol constants", () => {
  it("keeps the local BIP-341 internal key hex identical to the engine's", () => {
    expect(TAP_INTERNAL_KEY).toBe(engine.TAP_INTERNAL_KEY);
  });

  it("keeps the decoded internal key bytes identical to the engine's", () => {
    expect(Array.from(tapInternalPubkey)).toEqual(
      Array.from(engine.tapInternalPubkey),
    );
  });

  it("decodes the internal key to 32 bytes", () => {
    expect(tapInternalPubkey).toHaveLength(32);
  });
});
