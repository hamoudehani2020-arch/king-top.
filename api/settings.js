module.exports = async function (req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return res.status(500).json({ ok: false, error: "متغيرات Upstash Redis غير مضافة في Vercel" });
  }

  if (req.method === "GET") {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(["GET", "kingtop_config"])
      });
      const data = await r.json();
      if (data.error) return res.status(500).json({ ok: false, error: data.error });
      const config = data.result ? JSON.parse(data.result) : null;
      return res.status(200).json({ ok: true, config });
    } catch (e) {
      return res.status(500).json({ ok: false, error: e.message });
    }
  }

  if (req.method === "POST") {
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

    if (!userOk || !passOk) {
      return res.status(401).json({ ok: false, error: "بيانات المدير غير صحيحة" });
    }

    try {
      const configString = JSON.stringify(body.config);
      const r = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(["SET", "kingtop_config", configString])
      });
      const data = await r.json();
      if (data.error) return res.status(500).json({ ok: false, error: data.error });
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ ok: false, error: e.message });
    }
  }

  return res.status(405).json({ ok: false, error: "Method Not Allowed" });
};
