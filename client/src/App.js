import logo from "./logo.svg";
import "./App.css";
import LoginForm from "./Components/Auth/login";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import VendorRegistration from "./Components/Register/vendorReg";
import DashboardCompany from "./Components/Dashboard/dashboardCompany";
import { Authorization } from "./Components/Auth/authorization";


function App() {
  const role = sessionStorage.getItem('role');

  return (
    <div className="App">
      <Authorization />
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<VendorRegistration />} />
        <Route path="/Home/*" element={<DashboardCompany />} />
        {/* <Route path="/vendorHome/*" element={<DashboardVendor />} /> */}
      </Routes>
    </div>
  );
}

export default App;
