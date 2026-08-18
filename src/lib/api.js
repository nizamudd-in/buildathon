class ApiError extends Error {
  constructor(message, { status, fieldErrors } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function request(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    throw new ApiError(data?.error || `Request failed (${res.status})`, {
      status: res.status,
      fieldErrors: data?.fieldErrors,
    });
  }
  return data;
}

// ---- public registration endpoints ----

export function createRegistration(payload) {
  return request("/registrations", { method: "POST", body: payload });
}

export function getRegistration(id) {
  return request(`/registrations/${id}`);
}

export function submitPaymentDetails(id, utr) {
  return request(`/registrations/${id}/payment-details`, { method: "POST", body: { utr } });
}

// ---- admin endpoints ----

export function adminLogin(password) {
  return request("/admin/login", { method: "POST", body: { password } });
}

export function adminListRegistrations(token) {
  return request("/admin/registrations", { token });
}

export function adminVerifyPayment(id, token) {
  return request(`/admin/registrations/${id}/verify-payment`, { method: "POST", token });
}

export function adminRejectPayment(id, token) {
  return request(`/admin/registrations/${id}/reject-payment`, { method: "POST", token });
}

export function adminResendConfirmation(id, token) {
  return request(`/admin/registrations/${id}/resend-confirmation`, { method: "POST", token });
}

export { ApiError };
