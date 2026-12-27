export default function handler(req, res) {
  const secretData = process.env.KINGTOP_FB;
  if (!secretData) {
    return res.status(500).json({ error: "Missing KINGTOP_FB secret" });
  }
  res.setHeader("Content-Type", "application/json");
  res.status(200).send(secretData);
}
