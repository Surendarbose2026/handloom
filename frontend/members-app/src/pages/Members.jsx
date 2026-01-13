import { useEffect, useState } from "react";
import { getMembers, deleteMember } from "../services/api";
import MemberModal from "../components/MemberModal";
import "./Members.css";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null);

  function load() {
    getMembers().then(setMembers);
  }

  useEffect(load, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Member Details</h2>
        <button onClick={() => setSelected({})}>+ Add Member</button>
      </div>

      <table className="styled-table">
        <thead>
          <tr>
            <th>M.No</th>
            <th>Name</th>
            <th>Guardian</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Aadhar</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id}>
              <td>{m.member_no}</td>
              <td>{m.member_name}</td>
              <td>{m.guardian_name}</td>
              <td>{m.gender}</td>
              <td>{m.dob}</td>
              <td>{m.aadhar}</td>
              <td>
                <button onClick={() => setSelected(m)}>Edit</button>
                <button onClick={() => deleteMember(m.id).then(load)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <MemberModal
          selected={selected.id ? selected : null}
          onClose={() => {
            setSelected(null);
            load();
          }}
        />
      )}
    </div>
  );
}
