/**
 * Global zod settings. Import this for its side effect, before "zod", in every
 * module that builds schemas: `import "@/lib/zod-config";`
 * (src/lib/zod-config.test.ts fails if a module forgets).
 *
 * zod 4 speeds up object parsing by compiling code with `new Function`, and it
 * checks whether that is allowed the moment an object schema is built. Our
 * Content-Security-Policy does not allow `eval`, so the check shows up as a
 * CSP report and a Lighthouse "issues logged" warning. Turning `jitless` on
 * skips the check entirely. Our schemas are small, so parsing speed does not
 * change in any way a visitor could notice.
 *
 * Only `config` is imported, so each page still bundles just the parts of zod
 * it uses.
 */
import { config } from "zod";

config({ jitless: true });
