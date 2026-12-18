import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

// Execute the real pure TypeScript module, with no test dependency or checked-in JS duplicate.
const source = await readFile("src/lib/enquiry.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const api = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));
const valid = { name: "Demo Person", phone: "+1 (202) 555-0123", shootType: "pre-wedding", date: "2099-12-31", location: "Demo City", description: "" };
const allowed = ["pre-wedding", "cinematic"];
let assertions = 0;
function check(condition, message) { assert.ok(condition, message); assertions++; }
const validate = (changes = {}) => api.validateEnquiry({ ...valid, ...changes }, "2026-11-16", allowed);

check(Object.keys(validate().errors).length === 0, "Valid enquiry accepted");
for (const field of ["name", "phone", "shootType", "date", "location"]) {
  check(Boolean(validate({ [field]: "" }).errors[field]), field + " is required");
}
for (const phone of ["123", "1234567890123456", "++12025550123", "letters2025550123", "https://example.com"]) {
  check(Boolean(validate({ phone }).errors.phone), "Malformed phone rejected");
}
check(Boolean(validate({ name: "x".repeat(81) }).errors.name), "Long name rejected");
check(Boolean(validate({ location: "x".repeat(161) }).errors.location), "Long location rejected");
check(Boolean(validate({ description: "x".repeat(1501) }).errors.description), "Long description rejected");
check(Boolean(validate({ shootType: "injected" }).errors.shootType), "Unknown shoot category rejected");
for (const date of ["2026-11-15", "2027-02-29", "2099-02-30", "bad", "2099-13-01"]) {
  check(Boolean(validate({ date }).errors.date), "Invalid/past date rejected: " + date);
}
check(!validate({ date: "2026-11-16" }).errors.date, "Today accepted");
check(!validate({ date: "2028-02-29" }).errors.date, "Real leap day accepted");
check(validate({ name: "  Demo   Person  " }).input.name === "Demo Person", "Single-line data normalizes whitespace");
check(!validate({ name: "தமிழ் பெயர்" }).errors.name, "Unicode names supported");
check(api.todayInIndia(new Date("2026-11-15T19:00:00Z")) === "2026-11-16", "India date boundary respected");

const input = validate({
  name: "Demo & Test",
  location: "City? & Coast #1",
  description: "தமிழ் <script>alert(1)</script> + & ? #\nSecond line",
}).input;
const draft = api.buildEnquiryDraft(input, "Pre-Wedding");
const url = new URL(api.whatsappDraftUrl("+1 (202) 555-0123", draft)); // Fictional test number; never contacted.
check(url.origin === "https://wa.me" && url.pathname === "/12025550123", "Recipient normalized onto fixed WhatsApp origin");
check(url.searchParams.get("text") === draft, "Special characters, markup and Unicode survive safe URL encoding");
check(draft.includes("not a confirmed booking"), "Draft never confirms a booking");
check(!api.buildEnquiryDraft(valid, "Pre-Wedding").includes("Project description:"), "Optional empty description omitted");
for (const number of ["", "00000000", "123", "https://evil.example/12345678", "1/2025550123", "1202555012345678"]) {
  check(api.whatsappDraftUrl(number, draft) === null, "No draft URL for invalid or missing studio recipient");
}
for (const [instant, expected] of [
  ["2026-12-04T18:29:59Z", "2026-12-04"],
  ["2026-12-04T18:30:00Z", "2026-12-05"],
  ["2026-12-31T18:30:00Z", "2027-01-01"],
  ["2028-02-28T18:30:00Z", "2028-02-29"],
]) check(api.todayInIndia(new Date(instant)) === expected, "India midnight/year/leap boundary: " + instant);
check(Boolean(validate({date:"2100-02-29"}).errors.date), "Century non-leap date rejected");
console.log(`PASS: ${assertions} enquiry validation, encoding, date and configuration assertions.`);
