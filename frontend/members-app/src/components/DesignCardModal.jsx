import { useState } from "react";
import {
  PRODUCT_TYPES,
  PRODUCT_VARIETIES,
  YARN_TYPES
} from "../constants/designMaster";
import "./MemberForm.css";

export default function DesignCardModal({ onClose }) {
  const [form, setForm] = useState({
    product_type: "Cotton",
    product_variety: "Saree",

    warp_yarn: "",
    warp_kg: "",

    weft_yarn: "",
    weft_kg: "",

    extra_warp_yarn: "",
    extra_warp_kg: "",

    extra_weft_yarn: "",
    extra_weft_kg: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function save() {
    if (!form.product_type || !form.product_variety) {
      alert("Please select Product Type and Variety");
      return;
    }

    fetch("http://localhost:8000/design-cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => onClose())
      .catch(() => alert("Failed to save Design Card"));
  }

  return (
    <div className="modal">
      <div className="modal-box large">
        <h2 className="modal-title">Add Design Card</h2>

        {/* PRODUCT DETAILS */}
        <div className="form-section">
          <h4>Product Details</h4>

          <div className="form-grid">
            <div>
              <label>Product Type</label>
              <select
                value={form.product_type}
                onChange={(e) => {
                  const type = e.target.value;
                  setForm({
                    ...form,
                    product_type: type,
                    product_variety: PRODUCT_VARIETIES[type][0]
                  });
                }}
              >
                {PRODUCT_TYPES.map(p => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Product Variety</label>
              <select
                name="product_variety"
                value={form.product_variety}
                onChange={handleChange}
              >
                {PRODUCT_VARIETIES[form.product_type].map(v => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* WARP */}
        <div className="form-section">
          <h4>Warp</h4>
          <div className="form-grid">
            <div>
              <label>Type of Yarn</label>
              <select
                name="warp_yarn"
                value={form.warp_yarn}
                onChange={handleChange}
              >
                <option value="">Select Yarn</option>
                {YARN_TYPES.map(y => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Kilo Grams</label>
              <input
                type="number"
                step="0.01"
                name="warp_kg"
                value={form.warp_kg}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* WEFT */}
        <div className="form-section">
          <h4>Weft</h4>
          <div className="form-grid">
            <div>
              <label>Type of Yarn</label>
              <select
                name="weft_yarn"
                value={form.weft_yarn}
                onChange={handleChange}
              >
                <option value="">Select Yarn</option>
                {YARN_TYPES.map(y => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Kilo Grams</label>
              <input
                type="number"
                step="0.01"
                name="weft_kg"
                value={form.weft_kg}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* EXTRA WARP */}
        <div className="form-section">
          <h4>Extra Warp</h4>
          <div className="form-grid">
            <div>
              <label>Type of Yarn</label>
              <select
                name="extra_warp_yarn"
                value={form.extra_warp_yarn}
                onChange={handleChange}
              >
                <option value="">Select Yarn</option>
                {YARN_TYPES.map(y => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Kilo Grams</label>
              <input
                type="number"
                step="0.01"
                name="extra_warp_kg"
                value={form.extra_warp_kg}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* EXTRA WEFT */}
        <div className="form-section">
          <h4>Extra Weft</h4>
          <div className="form-grid">
            <div>
              <label>Type of Yarn</label>
              <select
                name="extra_weft_yarn"
                value={form.extra_weft_yarn}
                onChange={handleChange}
              >
                <option value="">Select Yarn</option>
                {YARN_TYPES.map(y => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Kilo Grams</label>
              <input
                type="number"
                step="0.01"
                name="extra_weft_kg"
                value={form.extra_weft_kg}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="modal-actions">
          <button className="primary" onClick={save}>
            Save Design Card
          </button>
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
