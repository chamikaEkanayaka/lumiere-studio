"use server";

export type ContactFormState = {
  ok: boolean;
  message?: string;
  errors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitContact(
  _prevState: ContactFormState | null,
  formData: FormData,
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email.";
  if (!message) errors.message = "Please tell us a bit about your project.";
  else if (message.length < 20)
    errors.message = "A few more words help us respond with the right scope.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  // Hook: connect Resend, SendGrid, or store in DB here.
  void phone;
  void service;

  return {
    ok: true,
    message:
      "Thank you — we have received your message and will reply within 1–2 business days.",
  };
}
