// Tests the app's real mailer (server/utils/mailer.js) against the LOCAL SMTP sink.
// Run with env: SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_USER=qa-sender@sink.invalid
//   SMTP_PASS=<sink password> MODE=positive|negative SINK_LOG=<same log file as the sink>
// NODE_TLS_REJECT_UNAUTHORIZED=0 is needed only for the sink's self-signed certificate.
// MODE=negative uses a wrong SMTP_PASS and must be rejected without delivering a message.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const mailerPath = path.join(here, "..", "server", "utils", "mailer.js");
const { sendPasswordResetEmail } = await import(pathToFileURL(mailerPath).href);

const LOG = process.env.SINK_LOG || "received.jsonl";
const count = () => (fs.existsSync(LOG) ? fs.readFileSync(LOG, "utf8").trim().split("\n").filter(Boolean).length : 0);
const link = "https://qa.invalid/#/admin?reset=QA-TOKEN-NOT-REAL";
const to = "qa-recipient@sink.invalid";
let ok = 0, fail = 0;
const check = (n, c, d = "") => { console.log(`${c ? "PASS" : "FAIL"}  ${n}${d ? "  (" + d + ")" : ""}`); c ? ok++ : fail++; };
const mode = process.env.MODE || "positive";

if (mode === "positive") {
  const before = count();
  const sent = await sendPasswordResetEmail(to, link);
  check("mailer sends through STARTTLS + AUTH to the local sink", sent === true, `returned ${sent}`);
  check("exactly one message reached the sink", count() === before + 1, `${before} -> ${count()}`);
  const last = JSON.parse(fs.readFileSync(LOG, "utf8").trim().split("\n").pop());
  check("envelope recipient is the requested address", last.envelope?.to?.[0] === to, JSON.stringify(last.envelope));
  check("authenticated as the configured sender", last.authUser === "qa-sender@sink.invalid", last.authUser);
  check("subject is the admin reset subject", /Subject: ElyvoraTech Admin\. Password Reset/.test(last.raw));
  check("message contains the reset link", last.raw.includes("QA-TOKEN-NOT-REAL"));
  check("From header uses the configured sender", /From: ElyvoraTech <qa-sender@sink\.invalid>/.test(last.raw));
  check("multipart text+html body", /multipart\/alternative/.test(last.raw));
} else {
  const before = count();
  let threw = false, msg = "";
  try { await sendPasswordResetEmail(to, link); } catch (e) { threw = true; msg = e.message; }
  check("wrong SMTP password is rejected and surfaces an error", threw, msg.slice(0, 100));
  check("rejected attempt did not deliver a message", count() === before, `${before} -> ${count()}`);
}
console.log(`\n${ok} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
