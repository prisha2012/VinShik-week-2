export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { email } = req.body || {};

  if (!email) {
    return res.status(400).json({ message: "Email is required.", code: "EMAIL_REQUIRED" });
  }



  const envList = process.env.KNOWN_EMAILS
    ? String(process.env.KNOWN_EMAILS)
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean)
    : null;
  const KNOWN_EMAILS = envList && envList.length > 0
    ? envList
    : [
        "alice@example.com",
        "bob@example.com",
        "team@zenadvisors.com",
      ];

  const lower = String(email).trim().toLowerCase();
  const exists = KNOWN_EMAILS.map((e) => e.toLowerCase()).includes(lower);

  await new Promise((r) => setTimeout(r, 400));

  if (!exists) {
    return res.status(404).json({ message: "Email not registered.", code: "EMAIL_NOT_FOUND" });
  }

  return res.status(200).json({ message: "Reset email dispatched." });
}
