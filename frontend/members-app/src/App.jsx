import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Accounts from "./pages/Accounts";
import Members from "./pages/Members";
import Navbar from "./components/Navbar";
import DesignCard from "./pages/DesignCard";


function App() {
  const isLoggedIn = localStorage.getItem("loggedIn");

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <Navbar />   {/* 👈 THIS IS WHY TABS WILL APPEAR */}
      <Routes>
        <Route path="/members" element={<Members />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="*" element={<Navigate to="/members" />} />
        <Route path="/design-card" element={<DesignCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
