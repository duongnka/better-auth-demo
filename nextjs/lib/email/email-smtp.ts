"use server";

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "mail.bluesim.com.vn",
  port: Number(465),
  secure: Number(465) === 465,
  auth: {
    user: "no-reply@bluesim.com.vn",
    pass: "sT2}JcsT5zoyOy!",
  },
});

export async function sendEmail({
  to,
  subject,
  html,
  from,
}: {
  to: string;
  subject: string;
  html: string;
  from?: string;
}) {
  return transporter.sendMail({
    from: from || "no-reply@bluesim.com.vn",
    to,
    subject,
    html,
  });
}