module.exports = async function (req, res) {
  res.setHeader("Content-Type", "application/json");
  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch (e) {
    body = {};
  }
  const validUser = process.env.ADMIN_USERNAME || "mohmmed1983";
  const validPass = process.env.ADMIN_PASSWORD;
  const userOk = !body.username || body.username.trim() === validUser;
  const passOk = Boolean(body.password && validPass && body.password === validPass);
  res.status(200).json({ ok: userOk && passOk });
};
