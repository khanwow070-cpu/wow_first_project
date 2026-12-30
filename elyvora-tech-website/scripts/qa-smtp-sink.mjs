// LOCAL SMTP SINK FOR TESTING ONLY. It listens on 127.0.0.1, requires STARTTLS
// and AUTH, and appends every received message to SINK_LOG. It sends nothing
// to the internet, so no real customer or admin mailbox is involved.
//
// Setup (outside the project, so smtp-server is not a project dependency):
//   mkdir ../../qa-tools && cd ../../qa-tools && npm install smtp-server@3
//   openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 2 -subj "/CN=127.0.0.1"
// Run (from the qa-tools folder, with the paths above):
//   SINK_USER=qa-sender@sink.invalid SINK_PASS=<random> SINK_LOG=received.jsonl node <path>/qa-smtp-sink.mjs
import { SMTPServer } from "smtp-server";
import fs from "node:fs";

const user = process.env.SINK_USER, pass = process.env.SINK_PASS;
const logFile = process.env.SINK_LOG || "received.jsonl";
if (!user || !pass) throw new Error("SINK_USER and SINK_PASS are required");

const server = new SMTPServer({
  secure: false,
  authOptional: false,
  key: fs.readFileSync(process.env.SINK_KEY || "key.pem"),
  cert: fs.readFileSync(process.env.SINK_CERT || "cert.pem"),
  onAuth(auth, session, cb) {
    if (auth.username === user && auth.password === pass) return cb(null, { user: auth.username });
    return cb(new Error("Invalid username or password"));
  },
  onData(stream, session, cb) {
    let data = "";
    stream.on("data", (chunk) => (data += chunk));
    stream.on("end", () => {
      fs.appendFileSync(logFile, JSON.stringify({
        at: new Date().toISOString(),
        authUser: session.user,
        envelope: { from: session.envelope.mailFrom.address, to: session.envelope.rcptTo.map((r) => r.address) },
        raw: data,
      }) + "\n");
      cb();
    });
  },
});
server.listen(Number(process.env.SINK_PORT || 2525), "127.0.0.1", () => console.log("SMTP sink listening on 127.0.0.1"));
