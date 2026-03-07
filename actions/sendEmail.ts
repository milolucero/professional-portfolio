"use server";

import React from "react";
import { headers } from "next/headers";
import { personalDetails } from "@/lib/data";
import { getErrorMessage, isValidString } from "@/lib/utils";
import { Resend } from "resend";
import ContactFormEmail from "@/email/contact-form-email";

const resend = new Resend(process.env.RESEND_API_KEY);

// Max 1 email per minute per IP to prevent abuse.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 1;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

export const sendEmail = async (formData: FormData) => {
  // Honeypot check: real users leave this field empty
  const website = formData.get("website");
  if (website) {
    return { data: null };
  }

  // Rate limiting by IP
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0].trim() ??
    headersList.get("x-real-ip") ??
    "unknown";
  if (!checkRateLimit(ip)) {
    return { error: "Too many requests. Please try again later." };
  }

  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // Simple server-side validation
  if (!isValidString(senderEmail, 500)) {
    return {
      error: "Invalid sender email.",
    };
  }

  if (!isValidString(message, 5000)) {
    return {
      error: "Invalid message.",
    };
  }

  let data;
  try {
    console.log(`Sending email by ${senderEmail}...`);

    data = await resend.emails.send({
      from: `${personalDetails.websiteName} <onboarding@resend.dev>`,
      to: personalDetails.email,
      replyTo: senderEmail as string,
      subject: "New message from contact form",
      react: React.createElement(ContactFormEmail, {
        senderEmail: senderEmail as string,
        message: message as string,
      }),
    });

    console.log("Email sent.");
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }

  return {
    data,
  };
};
