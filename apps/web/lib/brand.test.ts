import assert from "node:assert/strict";
import { test } from "node:test";
import { applyBrand, PRODUCT_NAME } from "./brand.ts";

test("messages show the product name", () => {
  assert.equal(
    applyBrand("OrderRestro Assistant", "Asistente de OrderRestro"),
    `Asistente de ${PRODUCT_NAME}`,
  );
});

test("the licence notice keeps the upstream name", () => {
  const key = "Nodedr OrderRestro is free software under the GNU AGPL-3.0.";
  assert.equal(applyBrand(key, key), key);
});
