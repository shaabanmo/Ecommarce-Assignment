export interface RegistrationValues {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export async function registerUser(values: RegistrationValues): Promise<{ message: string }> {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (response.status === 409) return { message: "An account with this email already exists. Please log in." };
    const data = await response.json().catch(() => null);
    return { message: data?.message ?? (response.ok ? "success" : "Could not create your account.") };
  } catch {
    return { message: "Could not reach the store. Please try again." };
  }
}
