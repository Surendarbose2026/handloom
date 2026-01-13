export default function MembersTable({ members, onEdit, onDelete }) {
  return (
    <table className="erp-table">
      <thead>
        <tr>
          <th>Sl No</th>
          <th>Member Code</th>
          <th>Member Name</th>
          <th>Thrift Contribution</th>
          <th>SSS Contribution</th>
          <th>State Subsidy</th>
          <th>State Interest</th>
          <th>Central Subsidy</th>
          <th>Central Interest</th>
          <th>Share Capital</th>
          <th>Member Interest</th>
          <th>Total</th>
          <th>Action</th> {/* EXTRA COLUMN */}
        </tr>
      </thead>
      <tbody>
        {members.map((m, i) => (
          <tr key={m.id}>
            <td>{i + 1}</td>
            <td>{m.member_code}</td>
            <td>{m.name}</td>
            <td>{m.thrift_amount}</td>
            <td>{m.sss_amount}</td>
            <td>{m.state_subsidy}</td>
            <td>{m.state_interest}</td>
            <td>{m.central_subsidy}</td>
            <td>{m.central_interest}</td>
            <td>{m.share_capital}</td>
            <td>{m.member_interest}</td>
            <td>{m.total}</td>
            <td>
              <button onClick={() => onEdit(m)}>Edit</button>
              <button onClick={() => onDelete(m.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
