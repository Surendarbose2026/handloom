import { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({
    member_no: "",
    member_name: "",
    guardian_name: "",
    gender: "",
    dob: "",
    aadhar: "",
    address: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function saveMember() {
    fetch("http://localhost:8000/member-details", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(() => alert("Member saved locally"))
      .catch(() => alert("Error saving member"));
  }

  return (
    <div>
      <h2>Member Registration</h2>

      <input name="member_no" placeholder="Member No" onChange={handleChange} />
      <input name="member_name" placeholder="Member Name" onChange={handleChange} />
      <input name="guardian_name" placeholder="Husband / Father Name" onChange={handleChange} />
      <input name="gender" placeholder="Gender" onChange={handleChange} />
      <input name="dob" placeholder="DOB (DD-MM-YYYY)" onChange={handleChange} />
      <input name="aadhar" placeholder="Aadhar" onChange={handleChange} />
      <textarea name="address" placeholder="Address" onChange={handleChange} />

      <button onClick={saveMember}>Save</button>
    </div>
  );
}
