/* D15 py C law: py-modules, py-libraries, py-files, py-exceptions, py-oop each
   show the running code line (one highlight) + the variables table at EVERY
   step, desktop 1440 + phone 390, AR + EN. It is the shared py-code-line
   census scoped to these five concepts (the oracle itself is not edited). */
process.env.PY_CODE_LINE_ONLY = "py-modules,py-libraries,py-files,py-exceptions,py-oop";
await import("./py-code-line.test.mjs");
