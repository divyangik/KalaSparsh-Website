import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const STATES = [
  "Maharashtra",
  "Gujarat",
  "Madhya Pradesh",
  "Rajasthan",
  "Karnataka",
  "Telangana",
  "Andhra Pradesh",
  "Tamil Nadu",
  "Kerala",
  "Goa",
  "Delhi",
  "Uttar Pradesh",
  "Haryana",
  "Punjab",
  "West Bengal",
  "Bihar",
  "Odisha",
  "Chhattisgarh",
  "Jharkhand",
  "Uttarakhand",
  "Himachal Pradesh",
  "Assam",
  "Other",
];
const F = [
  "full_name",
  "mobile",
  "address_line",
  "landmark",
  "city",
  "state",
  "pincode",
];

export function validate(v) {
  const e = {};
  if (!v.full_name?.trim()) e.full_name = "Enter your full name";
  if (!/^[6-9]\d{9}$/.test((v.mobile || "").replace(/\D/g, "").slice(-10)))
    e.mobile = "Enter a valid 10-digit mobile number";
  if (!v.address_line?.trim()) e.address_line = "Enter house no., street, area";
  if (!v.city?.trim()) e.city = "Enter your city";
  if (!v.state) e.state = "Select your state";
  if (!/^\d{6}$/.test((v.pincode || "").trim()))
    e.pincode = "Enter a 6-digit pincode";
  return e;
}

// controlled by parent so Checkout can save-then-order
export default function AddressForm({ value, onChange, errors = {} }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value });
  const fld = (k, label, props = {}) => (
    <label className={`fld${errors[k] ? " bad" : ""}`}>
      <span>{label}</span>
      <input value={value[k] || ""} onChange={set(k)} {...props} />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  );
  return (
    <div className="addr-grid">
      {fld("full_name", "Full name", { autoComplete: "name" })}
      {fld("mobile", "Mobile number", {
        inputMode: "numeric",
        maxLength: 13,
        autoComplete: "tel",
        placeholder: "10-digit number",
      })}
      <div className="span2">
        {fld("address_line", "Address (house no., street, area)", {
          autoComplete: "street-address",
        })}
      </div>
      {fld("landmark", "Landmark (optional)")}
      {fld("city", "City / Town", { autoComplete: "address-level2" })}
      <label className={`fld${errors.state ? " bad" : ""}`}>
        <span>State</span>
        <select value={value.state || ""} onChange={set("state")}>
          <option value="">Select state</option>
          {STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {errors.state && <em>{errors.state}</em>}
      </label>
      {fld("pincode", "Pincode", {
        inputMode: "numeric",
        maxLength: 6,
        autoComplete: "postal-code",
      })}
    </div>
  );
}

export function useAddressDraft() {
  const { profile } = useAuth();
  const [draft, setDraft] = useState({});
  useEffect(() => {
    if (profile)
      setDraft(Object.fromEntries(F.map((k) => [k, profile[k] || ""])));
  }, [profile]);
  const clean = () => ({
    ...draft,
    mobile: (draft.mobile || "").replace(/\D/g, "").slice(-10),
    full_name: draft.full_name?.trim(),
    address_line: draft.address_line?.trim(),
    city: draft.city?.trim(),
    pincode: draft.pincode?.trim(),
  });
  return [draft, setDraft, clean];
}
