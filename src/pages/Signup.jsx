import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes"
  });
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (ev) => {
    ev.preventDefault();
    navigate("/account"); // simulate backend call
  };

  // ✅ Validation: all required fields must be filled
  const isValid =
    form.fullName.trim() &&
    form.phone.trim() &&
    form.email.trim() &&
    form.password.trim() &&
    form.agency;

  return (
    <div className="h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Create your PopX account
        </h2>
      </div>

      <form className="mt-6 flex-1 flex flex-col" onSubmit={onSubmit}>
        <InputField
          label="Full Name*"
          name="fullName"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={onChange}
        />
        <InputField
          label="Phone number*"
          name="phone"
          placeholder="9876543210"
          value={form.phone}
          onChange={onChange}
        />
        <InputField
          label="Email address*"
          name="email"
          placeholder="your@email.com"
          value={form.email}
          onChange={onChange}
        />
        <InputField
          label="Password *"
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={onChange}
        />
        <InputField
          label="Company name"
          name="company"
          placeholder="Company (optional)"
          value={form.company}
          onChange={onChange}
        />

        <div className="mt-3 mb-6 text-sm">
          <div className="text-gray-700 mb-2">Are you an Agency?*</div>
          <div className="flex items-center gap-6">
            <label className="inline-flex items-center space-x-2">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === "yes"}
                onChange={onChange}
              />
              <span className="text-sm">Yes</span>
            </label>
            <label className="inline-flex items-center space-x-2">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === "no"}
                onChange={onChange}
              />
              <span className="text-sm">No</span>
            </label>
          </div>
        </div>

        <div className="mt-auto">
          <Button type="submit" variant="primary" disabled={!isValid}>
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
}
