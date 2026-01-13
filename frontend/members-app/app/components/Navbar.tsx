import { Link } from "react-router-dom";

const tabs = [
  { name: "Master", path: "/master" },
  { name: "Process", path: "/process" },
  { name: "Issue To Weavers", path: "/issue-to-weavers" },
  { name: "Sales", path: "/sales" },
  { name: "Reports", path: "/reports" },
  { name: "Stock", path: "/stock" },
  { name: "Registration", path: "/registration" },
  { name: "Accounts", path: "/accounts" },
  { name: "Pending", path: "/pending" },
  { name: "Profile", path: "/profile" }
];

export default function Navbar() {
  return (
    <nav style={{ background: "#bfe3ef", padding: "10px" }}>
      {tabs.map(tab => (
        <Link
          key={tab.name}
          to={tab.path}
          style={{ marginRight: "15px", fontWeight: "bold" }}
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  );
}
