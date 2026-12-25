export interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
}

const STORAGE_KEY = "nandi_customer_profile";

export const emptyProfile: CustomerProfile = { name: "", phone: "", email: "", address: "" };

export function readCustomerProfile(): CustomerProfile {
  if (typeof window === "undefined") return emptyProfile;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      name: String(saved.name || ""),
      phone: String(saved.phone || ""),
      email: String(saved.email || ""),
      address: String(saved.address || ""),
    };
  } catch {
    return emptyProfile;
  }
}

export function saveCustomerProfile(profile: CustomerProfile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  window.dispatchEvent(new Event("nandi_profile_updated"));
}

export function clearCustomerProfile() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("nandi_profile_updated"));
}

export function hasSavedAccount(profile: CustomerProfile) {
  return Boolean(profile.name.trim() && (profile.phone.trim() || profile.email.trim()));
}

export function hasDeliveryDetails(profile: CustomerProfile) {
  return Boolean(profile.name.trim() && profile.phone.trim() && profile.address.trim());
}
