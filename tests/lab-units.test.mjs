import test from "node:test";
import assert from "node:assert/strict";
import { convertLab, labCodeOf, labDefaults } from "../js/lab-units.js";
import { parseExtract } from "../js/health-lib.js";

test("Chinese SI units convert to US", () => {
  const c = convertLab("total_chol", 5.2, "mmol/L", null, 5.2, "us");
  assert.equal(c.unit, "mg/dL"); assert.equal(c.value, 201); assert.equal(c.hi, 201); assert.ok(c.converted);
  assert.equal(convertLab("creatinine", 70, "μmol/L", 44, 133, "us").value, 0.792);
  assert.equal(convertLab("hgb", 135, "g/L", 120, 160, "us").value, 13.5);
  assert.equal(convertLab("glucose", 5.4, "mmol/L", 3.9, 6.1, "us").value, 97.3);
});
test("US values convert to metric when the setting is metric", () => {
  const c = convertLab("ldl", 150, "mg/dL", null, 100, "metric");
  assert.equal(c.unit, "mmol/L"); assert.equal(c.value, 3.88); assert.ok(c.converted);
  assert.deepEqual(labDefaults("glucose", "metric"), { unit: "mmol/L", low: 3.89, high: 5.5 });
});
test("same unit untouched, unknown unit untouched, empty unit guessed only when obvious", () => {
  assert.equal(convertLab("ldl", 150, "mg/dL", null, 100, "us").converted, false);
  assert.equal(convertLab("ldl", 150, "foo", null, 100, "us").value, 150);
  assert.equal(convertLab("glucose", 5.4, "", null, null, "us").value, 97.3);   // 5.4 看就是 mmol/L
  assert.equal(convertLab("glucose", 95, "", null, null, "us").value, 95);
  assert.equal(convertLab("b12", 400, "", null, null, "metric").value, 400);    // 倍数不大，猜不出：不动
  assert.equal(convertLab("a1c", 42, "mmol/mol", null, null, "us").value, 5.99);
});
test("Chinese test names map to codes", () => {
  assert.equal(labCodeOf("甘油三酯"), "trig");
  assert.equal(labCodeOf("低密度脂蛋白胆固醇"), "ldl");
  assert.equal(labCodeOf("高密度脂蛋白胆固醇(HDL-C)"), "hdl");
  assert.equal(labCodeOf("谷丙转氨酶"), "alt");
  assert.equal(labCodeOf("空腹血糖"), "glucose");
});
test("parseExtract converts a Chinese report to the selected system and keeps printed ranges converted", () => {
  const j = JSON.stringify({ labs: [{ name: "总胆固醇", value: 5.2, unit: "mmol/L", ref_high: 5.2 }, { name: "甘油三酯", value: 1.5, unit: "mmol/L" }, { name: "肌酐", value: 70, unit: "µmol/L", ref_low: 44, ref_high: 133 }] });
  const us = parseExtract(j, "us").labs;
  assert.deepEqual([us[0].value, us[0].unit, us[0].ref_high, us[0].orig], [201, "mg/dL", 201, "5.2 mmol/L"]);
  assert.deepEqual([us[1].value, us[1].unit, us[1].ref_high], [133, "mg/dL", 150]);   // 没印范围 → 美制默认
  const me = parseExtract(j, "metric").labs;
  assert.deepEqual([me[0].value, me[0].unit, me[0].orig], [5.2, "mmol/L", ""]);
  assert.deepEqual([me[1].unit, me[1].ref_high], ["mmol/L", 1.69]);
});

test("defaults follow sex; kids get no adult default", () => {
  assert.equal(labDefaults("hdl", "us", { sex: "f", age: 50 }).low, 50);
  assert.equal(labDefaults("hdl", "us", { sex: "m", age: 50 }).low, 40);
  assert.deepEqual([labDefaults("hgb", "us", { sex: "f" }).low, labDefaults("hgb", "us", { sex: "m" }).low], [12, 13.5]);
  assert.deepEqual([labDefaults("hgb", "metric", { sex: "f" }).low, labDefaults("hgb", "metric", { sex: "f" }).unit], [120, "g/L"]);
  assert.equal(labDefaults("ldl", "us", { sex: "f" }).high, 100);              // 男女一样的项目不变
  assert.equal(labDefaults("hdl", "us", { sex: "m", age: 9 }).low, null);      // 孩子：不套成人范围
  assert.equal(labDefaults("hdl", "us").low, 40);                              // 没填性别：沿用原来的默认
});
test("parseExtract uses the person's sex for ranges the report didn't print", () => {
  const j = JSON.stringify({ labs: [{ name: "HDL", value: 45, unit: "mg/dL" }] });
  assert.equal(parseExtract(j, "us", { sex: "f", age: 60 }).labs[0].ref_low, 50);
  assert.equal(parseExtract(j, "us", { sex: "m", age: 60 }).labs[0].ref_low, 40);
});
