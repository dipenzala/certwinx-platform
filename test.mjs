import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import handler from "./api/contact.js";
import fs from "node:fs";
import path from "node:path";
let count = 0,
  links = 0;
for (const file of fs
  .readdirSync("dist", { recursive: true })
  .filter((f) => f.endsWith("index.html"))) {
  count++;
  const html = fs.readFileSync(path.join("dist", file), "utf8");
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    assert(
      fs.existsSync("dist" + url.split("?")[0]),
      file + " links to " + url,
    );
    links++;
  }
}
console.log(
  count,
  "HTML entries,",
  links,
  "local asset and link references checked",
);
const res = {
  setHeader() {},
  status(s) {
    this.s = s;
    return this;
  },
  json(body) {
    this.body = body;
  },
};
const call = async (body, code) => {
  await handler(
    { headers: { "content-type": "application/json" }, method: "POST", body },
    res,
  );
  assert.equal(res.s, code);
  assert.equal(res.body.success, code === 200);
};
const lead = {
  name: "Test",
  email: "example@example.com",
  service: "Alpine",
  message: "New site",
};
delete process.env.SMTP_USER;
await call(lead, 503);
await call({ ...lead, email: "x" }, 400);
process.env.SMTP_USER = "local";
process.env.SMTP_PASS = "test";
let accept = true;
nodemailer.createTransport = () => ({
  sendMail: async (msg) => {
    assert.equal(msg.replyTo, lead.email);
    assert(msg.text.includes(lead.service));
    return accept ? { accepted: [msg.to] } : { accepted: [] };
  },
});
await call(lead, 200);
accept = false;
await call(lead, 502);
console.log("Mock SMTP tests OK");
