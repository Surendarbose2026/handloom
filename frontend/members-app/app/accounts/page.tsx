"use client";
import { useEffect, useState } from "react";

export default function AccountsPage() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/accounts/members")
      .then((res) => res.json())
      .then((data) => setMembers(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Member Accounts Details</h2>

      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th>Member Code</th>
            <th>Member Name</th>
            <th>Thrift Contribution</th>
            <th>SSS Contribution</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m: any) => (
            <tr key={m.id}>
              <td>{m.member_code}</td>
              <td>{m.member_name}</td>
              <td>{m.thrift_amount}</td>
              <td>{m.sss_amount}</td>
              <td>{m.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
