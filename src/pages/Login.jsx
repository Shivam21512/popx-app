import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const disabled = !form.email || !form.password;

  const onSubmit = (e) => {
    e.preventDefault();
    // for the qualifier, we'll just navigate to account to show layout
    navigate("/account");
  };

  return (
    <div className="h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Signin to your PopX account</h2>
        <p className="text-gray-500 mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>

      <form className="mt-6 flex-1 flex flex-col" onSubmit={onSubmit}>
        <InputField label="Email Address" name="email" placeholder="Enter email address" value={form.email} onChange={onChange} />
        <InputField label="Password" type="password" name="password" placeholder="Enter password" value={form.password} onChange={onChange} />

        <div className="mt-4">
          <Button type="submit" variant={disabled ? "ghost" : "primary"} disabled={disabled}>Login</Button>
        </div>
      </form>
    </div>
  );
}
