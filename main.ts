import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 100;
const HOTFIX_COMMIT =
  "fix(billing): revert 16:59 Friday deploy double-charging prod cards";

function assertValidOneLiner(line: string, limit: number): string {
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error("Entry must be a single line without newline characters.");
  }
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry cannot be empty or whitespace.");
  }
  if (trimmed !== line) {
    throw new Error("Entry cannot contain leading or trailing whitespace.");
  }
  if (trimmed.length > limit) {
    throw new Error(`Entry exceeds ${limit} characters (${trimmed.length}).`);
  }
  return trimmed;
}

function resolveOutputDirectory(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return override && override.length > 0 ? override : "/output";
}

function main(): void {
  const entry = assertValidOneLiner(HOTFIX_COMMIT, MAX_LENGTH);
  const outDir = resolveOutputDirectory();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
