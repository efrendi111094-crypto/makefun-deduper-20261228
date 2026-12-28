import { readdirSync, readFileSync, writeFileSync } from "fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [name] = readdirSync(inputDirectory);

// Latin-1 maps every byte to one character and back, so lines compare
// byte-exactly (BOM included) without paying for UTF-8 decoding.
const text = readFileSync(inputDirectory + "/" + name, "latin1");
const lines = text.split("\n");
// The single trailing newline leaves an empty tail element, so the
// backward walk starts one before the end instead of popping it.

// Walk backwards: the first time a line is seen from the end is its
// last occurrence, which is exactly the copy that must be kept.
const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 2; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
kept.reverse();

// Writing with the latin1 encoding turns each character back into
// the byte it came from, with no intermediate Buffer copy.
writeFileSync(
  outputDirectory + "/" + name.slice(0, -3) + ".out",
  kept.join("\n") + "\n",
  "latin1",
);
