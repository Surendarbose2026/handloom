import { useState } from "react";
import { addMember, updateMember } from "../services/api";
import "./MemberForm.css";

export default function MemberModal({ selected, onClose }) {
  const [form, setForm] = useState(
    selected || {
      member_no: "",
      member_name: "",
      guardian_name: "",
      gender: "",
      dob: "",
      aadhar: "",
      address: ""
    }
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function save() {
    if (!/^[A-Za-z\s]+$/.test(form.member_name)) {
      alert("Member name should contain only alphabets");
      return;
    }

    if (!form.gender || !form.dob) {
      alert("Please fill all required fields");
      return;
    }

    if (!/^\d{12}$/.test(form.aadhar)) {
      alert("Aadhar must be 12 digits");
      return;
    }

    if (selected) {
      updateMember(selected.id, form).then(onClose);
    } else {
      addMember(form).then(onClose);
    }
  }

  return (
    <div className="modal">
      <div className="modal-box large">
        <h2 className="modal-title">
          {selected ? "Edit Member Details" : "Add New Member"}
        </h2>

        {/* SECTION 1 */}
        <div className="form-section">
          <h4>Basic Information</h4>

          <div className="form-grid">
            <div>
              <label>Member Number *</label>
              <input
                name="member_no"
                value={form.member_no}
                onChange={handleChange}
                placeholder="Enter member number"
              />
            </div>

            <div>
              <label>Member Name *</label>
              <input
                name="member_name"
                value={form.member_name}
                onChange={handleChange}
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label>Husband / Father Name</label>
              <input
                name="guardian_name"
                value={form.guardian_name}
                onChange={handleChange}
                placeholder="Enter guardian name"
              />
            </div>

            <div>
              <label>Gender *</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="form-section">
          <h4>Identity Details</h4>

          <div className="form-grid">
            <div>
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Aadhar Number *</label>
              <input
                name="aadhar"
                value={form.aadhar}
                maxLength={12}
                onChange={(e) => {
                  if (/^\d*$/.test(e.target.value)) {
                    setForm({ ...form, aadhar: e.target.value });
                  }
                }}
                placeholder="12 digit Aadhar number"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3 */}
        <div className="form-section">
          <h4>Address Details</h4>

          <label>Residential Address *</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter full address"
            rows={3}
          />
        </div>

        {/* ACTIONS */}
        <div className="modal-actions">
          <button className="primary" onClick={save}>
            Save Member
          </button>
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
