// Same rules the backend enforces, so the UI can give live feedback.
export function passwordChecks(pw) {
  return [
    { label: "At least 8 characters", ok: pw.length >= 8 },
    { label: "An uppercase letter", ok: /[A-Z]/.test(pw) },
    { label: "A lowercase letter", ok: /[a-z]/.test(pw) },
    { label: "A number", ok: /\d/.test(pw) },
    { label: "A special character", ok: /[^A-Za-z0-9]/.test(pw) },
  ];
}

export const passwordValid = (pw) => passwordChecks(pw).every((c) => c.ok);
