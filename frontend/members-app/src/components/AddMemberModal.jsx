import "./AddMemberModal.css";

export default function AddMemberModal({ onClose, onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const member = {
      memberNo: formData.get("memberNo"),
      memberName: formData.get("memberName"),
      guardianName: formData.get("guardianName"),
      gender: formData.get("gender"),
      dob: formData.get("dob"),
      aadhaar: formData.get("aadhaar"),
      address: formData.get("address"),
    };

    onSave(member);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Member</h2>

        <form onSubmit={handleSubmit}>
          <input name="memberNo" placeholder="Member No" required />
          <input name="memberName" placeholder="Member Name" required />
          <input name="guardianName" placeholder="Husband / Father Name" required />

          <select name="gender" required>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input type="date" name="dob" required />
          <input name="aadhaar" placeholder="Aadhaar Number" maxLength={12} />
          <textarea name="address" placeholder="Address" rows="3" />

          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
