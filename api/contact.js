// ============================================================
// api/contact.js — Backend form kontak (Vercel Serverless)
// Menerima kiriman form dari website, lalu mengirim email ke admin.
// Email tujuan diambil dari env: EMAIL_USER (mis. keen.flix24@gmail.com)
// ============================================================

const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method tidak diizinkan." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (err) {
      body = {};
    }
  }

  const nama = String(body.nama || "").trim();
  const email = String(body.email || "").trim();
  const kebutuhan = String(body.kebutuhan || "-").trim();
  const pesan = String(body.pesan || "").trim();
  const honeypot = String(body._website || "").trim();

  // Anti-spam: field tersembunyi. Kalau terisi, berarti bot — anggap sukses tanpa mengirim.
  if (honeypot) {
    return res.status(200).json({ ok: true, message: "Pesan berhasil dikirim." });
  }

  if (!nama || !email || !pesan) {
    return res.status(400).json({ ok: false, message: "Harap lengkapi nama, email, dan pesan." });
  }

  const EMAIL_USER = process.env.EMAIL_USER;
  const EMAIL_PASS = process.env.EMAIL_APP_PASSWORD;

  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Env EMAIL_USER / EMAIL_APP_PASSWORD belum diatur di Vercel.");
    return res.status(500).json({ ok: false, message: "Server email belum dikonfigurasi." });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:2px solid #d4af37;border-radius:24px;overflow:hidden;">' +
    '<div style="background:linear-gradient(135deg,#e9cf9b,#b8860b);color:#fff;padding:18px 24px;font-size:18px;font-weight:bold;">' +
    "Kirana Karya — Pesan Baru dari Website" +
    "</div>" +
    '<div style="padding:24px;">' +
    "<p><strong>Nama:</strong> " + escapeHtml(nama) + "</p>" +
    "<p><strong>Email:</strong> " + escapeHtml(email) + "</p>" +
    "<p><strong>Kebutuhan:</strong> " + escapeHtml(kebutuhan) + "</p>" +
    '<p style="margin-top:18px;"><strong>Pesan:</strong></p>' +
    '<p style="background:#fff8ea;padding:16px;border-radius:14px;white-space:pre-wrap;">' + escapeHtml(pesan) + "</p>" +
    "</div>" +
    "</div>";

  const text =
    "Kirana Karya — Pesan Baru dari Website\n\n" +
    "Nama: " + nama + "\n" +
    "Email: " + email + "\n" +
    "Kebutuhan: " + kebutuhan + "\n\n" +
    "Pesan:\n" + pesan;

  try {
    await transporter.sendMail({
      from: '"Kirana Karya — Website" <' + EMAIL_USER + ">",
      to: EMAIL_USER,
      replyTo: email,
      subject: "Pesan Baru dari Website — " + nama,
      text: text,
      html: html,
    });
    return res.status(200).json({ ok: true, message: "Pesan berhasil dikirim." });
  } catch (err) {
    console.error("Gagal mengirim email:", err);
    return res.status(500).json({ ok: false, message: "Gagal mengirim email. Coba beberapa saat lagi." });
  }
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
