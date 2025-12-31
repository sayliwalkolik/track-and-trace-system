// current working code

// import React, { useEffect, useState } from "react";
// import { Box, Divider, Typography } from "@mui/material";
// import { Routes, Route, useNavigate } from "react-router-dom";
// import DashboardCard from "./dashboardCard";
// import { ReactComponent as PrepareRFQIcon } from "../SVG/edit-message_16866128.svg";
// import { ReactComponent as QuoteIcon } from "../SVG/message-dollar_9768566.svg";
// import { ReactComponent as ProductIcon } from "../SVG/square-plus_9243326.svg";
// import { ReactComponent as CSQIcon } from "../SVG/ballot-check_9821475.svg";
// import { ReactComponent as POIcon } from "../SVG/receipt-svgrepo-com.svg";
// import { ReactComponent as AcknowledgementIcon } from "../SVG/library.svg";
// import PrepareRFQ from "./prepareRFQ/prepareRFQ";
// import ResponsiveAppBar from "./Navbar/navbar";
// import { getNewlyRegisteredVendors } from "../Services/Vendor/vendor.service";
// import NotificationPanel from "./Notifications/notificationPanel";
// import NewRFQs from "./NewRFQ's/newRFQs";
// import Quotation from "./Quotation/responseToRFQ";
// import NewQuotes from "./NewQuotes/newQuotes";
// import ViewQuotation from "./Quotation/viewQuote";
// import ViewRFQ from "./prepareRFQ/viewRFQ";
// import AddProject from "./Project/addProject";
// import AddProduct from "./Product/addProduct";
// import GenerateCSQ from "./CSQ/generateCSQ";
// import NewCSQs from "./NewCSQs/newCSQs";
// import PurchaseOrder from "./PurchaseOrder/purchaseOrder";
// import NewPO from "./NewPO/newPO";
// import ViewPO from "./PurchaseOrder/viewPO";
// import POAcknowledgement from "./PurchaseOrder/acknowlegdement";
// import NewAcknowledgement from "./AllPOAcknowledgement/newAcknowledgement";
// import POAcceptanceLetter from "./PurchaseOrder/acknowlegdementAdd";
// import VendorMSPForm from "./MSP/vendorMSPForm";
// import PurchaserMSPUpdateForm from "./MSP/adminMSPForm";
// import ViewPOVendor from "./PurchaseOrder/viewPOVendor";
// import Vendors from "./Vendors/vendors";
// import MSPView from "./MSP/viewMSP";
// import AllMSPVendor from "./MSP/allMSPVendor";
// import MSPUpdateForm from "./MSP/adminMSPForm";
// import { Drawer, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";


// const DashboardCompany = () => {
//   const navigate = useNavigate();
//   const role = sessionStorage.getItem("role");

//   const [selectedCard, setSelectedCard] = useState("");
//   const [newUsers, setNewUsers] = useState(null);
//   const [openDrawer, setOpenDrawer] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [rfq, setRFQ] = useState(null);
//   const [quote, setQuote] = useState(null);
//   const [PO, setPO] = useState(null);
//   const [msp, setMsp] = useState(null);

//   useEffect(() => {
//     const fetchVendors = async () => {
//       const response = await getNewlyRegisteredVendors();
//       setNewUsers(response?.length || 0);
//     };
//     fetchVendors();
//   }, []);

//   useEffect(() => {
//     if (newUsers && newUsers > 0) {
//       const newMessage = {
//         text: `New Vendor Registered: ${newUsers} vendor${newUsers > 1 ? "s" : ""}`,
//         timestamp: new Date(),
//       };
//       setMessages((prev) =>
//         prev.some((msg) => msg.text === newMessage.text)
//           ? prev
//           : [...prev, newMessage]
//       );
//     }
//   }, [newUsers]);

//   const handleCardClick = (key) => {
//     setSelectedCard(key);
//     navigate(`/Home/${key}`);
//   };

//   const handleNotificationClick = (key) => {
//     setOpenDrawer(true);
//     handleCardClick(key);
//   };

//   const removeNotification = (val) =>
//     setMessages((prev) => prev.filter((item) => item.text !== val));

//   const removeNotifications = () => setMessages([]);

//   const handleIndividualRFQ = (rfqData) => {
//     setRFQ(rfqData);
//     navigate(role === "ADMIN" ? "viewRFQ" : "quotation");
//   };

//   const handleIndividualQuotation = (data) => {
//     setQuote(data);
//     navigate("viewQuote");
//   };

//   const handleIndividualCSQ = (data) => {
//     setQuote(data);
//     navigate("viewCSQ");
//   };

//   const handleIndividualPO = (data) => {
//     setQuote(data);
//     navigate("purchaseOrder");
//   };

//   const handleViewPO = (data) => {
//     setPO(data);
//     navigate("viewPO");
//   };

//   const handleAcknowledgement = (data) => {
//     setPO(data);
//     navigate("acknowledgement")
//   }

//   const handleViewAcknowledgement = (data) => {
//     setPO(data);
//     navigate("viewAcknowledgement")
//   }

//   const handleNewMSP = (data) => {
//     console.log((data, 'mspdata'));
//     setPO(data);
//     navigate("createMSP")
//   }

//   const handleViewMSP = (data) => {
//     console.log((data, 'data'));
//     setMsp(data);
//     navigate("viewMSP")
//   };

//   const handleUpdateMSP = (data) => {
//     console.log((data, 'data'));
//     setMsp(data);
//     navigate("updateMSP")
//   };

//   const adminCards = [
//     { title: "Prepare RFQ", icon: PrepareRFQIcon, key: "prepareRFQ" },
//     { title: "Quotations", icon: QuoteIcon, key: "allQuotation", badgeCount: newUsers },
//     { title: "Add Products", icon: ProductIcon, key: "addProducts" },
//     { title: "Add Projects", icon: ProductIcon, key: "addProjects" },
//     { title: "RFQ's", icon: PrepareRFQIcon, key: "newRFQs" },
//     { title: "CSQ's", icon: CSQIcon, key: "newCSQs" },
//     { title: "PO's", icon: POIcon, key: "newPOs" },
//     { title: "PO Acknowledgment", icon: AcknowledgementIcon, key: "allAcknowledgement" },
//     { title: "All MSP", icon: CSQIcon, key: "allMSP" },
//     { title: "Vendors", icon: CSQIcon, key: "vendors" },
//   ];

//   const vendorCards = [
//     { title: "RFQ's", icon: PrepareRFQIcon, key: "newRFQs" },
//     { title: "All Quotations", icon: QuoteIcon, key: "allQuotation", badgeCount: newUsers },
//     { title: "PO's", icon: POIcon, key: "newPOs" },
//     { title: "PO Acknowledgment", icon: AcknowledgementIcon, key: "allAcknowledgement" },
//     { title: "All MSP", icon: CSQIcon, key: "allMSP" },
//   ];

//   const vendorMilestones = [
//     {
//       stage: 'Design Approval',
//       startDate: '2025-07-01',
//       estimatedDate: '2025-07-05',
//       notes: 'Initial sketches done'
//     },
//     {
//       stage: 'Procurement',
//       startDate: '2025-07-06',
//       estimatedDate: '2025-07-15',
//       notes: ''
//     }
//   ];

//   const cardsToRender = role === "ADMIN" ? adminCards : vendorCards;
//   const drawerWidth = 240;

//   return (
//     <Box display="flex" flexDirection="column" overflow="hidden">
//       <ResponsiveAppBar />
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           gap: 3,
//           flexWrap: "wrap",
//           padding: 6,
//         }}
//       >
//         {cardsToRender.map(({ title, icon: Icon, key, badgeCount }) => (
//           <DashboardCard
//             key={key}
//             title={title}
//             icon={
//               <Icon
//                 width={40}
//                 height={40}
//                 style={{
//                   fill: selectedCard === key ? "rgba(121, 15, 240, 0.77)" : "inherit",
//                 }}
//               />
//             }
//             cardClick={() => handleCardClick(key)}
//             selected={selectedCard === key}
//             badgeCount={badgeCount}
//           />
//         ))}
//       </Box>
//       {/* <Box display="flex">
//         <Drawer
//           variant="permanent"
//           anchor="left"
//           sx={{
//             width: 240,
//             flexShrink: 0,
//             '& .MuiDrawer-paper': {
//               width: 240,
//               boxSizing: 'border-box',
//               backgroundColor: '#f5f5f5',
//             },
//           }}
//         >
//           <Box sx={{ overflow: 'auto', position: 'relative', top: 100 }}>
//             <List sx={{ marginLeft : 'auto', marginRight : 'auto' }}>
//               <Divider />
//               {cardsToRender.map(({ title, icon: Icon, key, badgeCount }) => (
//                 <ListItemButton
//                   key={key}
//                   selected={selectedCard === key}
//                   onClick={() => handleCardClick(key)}
//                 >
//                   <ListItemIcon>
//                     <Icon
//                       width={24}
//                       height={24}
//                       style={{
//                         fill: selectedCard === key ? "rgba(121, 15, 240, 0.77)" : "inherit",
//                       }}
//                     />
//                   </ListItemIcon>
//                   <ListItemText primary={title} />
//                   {badgeCount > 0 && (
//                     <Box
//                       sx={{
//                         ml: 1,
//                         backgroundColor: "#ff1744",
//                         color: "#fff",
//                         borderRadius: '50%',
//                         width: 24,
//                         height: 24,
//                         display: 'flex',
//                         justifyContent: 'center',
//                         alignItems: 'center',
//                         fontSize: 12,
//                       }}
//                     >
//                       {badgeCount}
//                     </Box>
//                   )}
//                 </ListItemButton>
//               ))}
//             </List>
//           </Box>
//         </Drawer>
//         <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
//           <ResponsiveAppBar />
//         </Box>
//       </Box> */}

//       <Box sx={{  flexGrow: 3, p : 3}}>
//         <Routes>
//           {role === "ADMIN" ? (
//             <>
//               <Route path="prepareRFQ" element={<PrepareRFQ />} />
//               <Route
//                 path="allQuotation"
//                 element={
//                   <NewQuotes
//                     handleIndividualQuotation={handleIndividualQuotation}
//                     handleIndividualCSQ={handleIndividualCSQ}
//                     handleIndividualPO={handleIndividualPO}
//                   />
//                 }
//               />
//               <Route path="viewQuote" element={<ViewQuotation combinedState={quote} />} />
//               <Route path="viewRFQ" element={<ViewRFQ combinedState={rfq} />} />
//               <Route path="newRFQs" element={<NewRFQs handleIndividualRFQ={handleIndividualRFQ} />} />
//               <Route path="addProjects" element={<AddProject />} />
//               <Route path="addProducts" element={<AddProduct />} />
//               <Route path="newCSQs" element={<NewCSQs handleIndividualCSQ={handleIndividualCSQ} />} />
//               <Route path="viewCSQ" element={<GenerateCSQ quote={quote} />} />
//               <Route path="purchaseOrder" element={<PurchaseOrder quote={quote} />} />
//               <Route path="newPOs" element={<NewPO handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} handleNewMSP={handleNewMSP} />} />
//               <Route path="allAcknowledgement" element={<NewAcknowledgement handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} />} />
//               <Route path="viewPO" element={<ViewPO combinedState={PO} />} />
//               <Route path="acknowledgement" element={<POAcknowledgement poData={PO} />} />
//               <Route path="ongoingMSP" element={<PurchaserMSPUpdateForm vendorMilestones={vendorMilestones} />} />
//               <Route path="vendors" element={<Vendors />} />
//               <Route path="allMSP" element={<AllMSPVendor handleViewMSP={handleViewMSP} handleUpdateMSP={handleUpdateMSP} />} />
//               <Route path="viewMSP" element={<MSPView msp={msp} />} />
//             </>
//           ) : (
//             <>
//               <Route path="newRFQs" element={<NewRFQs handleIndividualRFQ={handleIndividualRFQ} />} />
//               <Route path="quotation" element={<Quotation rfq={rfq} />} />
//               <Route path="allQuotation" element={<NewQuotes handleIndividualQuotation={handleIndividualQuotation} />} />
//               <Route path="viewQuote" element={<ViewQuotation combinedState={quote} />} />
//               <Route path="viewPO" element={<ViewPOVendor combinedState={PO} />} />
//               <Route path="newPOs" element={<NewPO handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} handleMSP={handleNewMSP} />} />
//               <Route path="allAcknowledgement" element={<NewAcknowledgement handleViewPO={handleViewPO} handleAcknowledgement={handleViewAcknowledgement} />} />
//               <Route path="acknowledgement" element={<POAcceptanceLetter poData={PO} />} />
//               <Route path="viewAcknowledgement" element={<POAcknowledgement poData={PO} />} />
//               <Route path="createMSP" element={<VendorMSPForm PO={PO} />} />
//               <Route path="allMSP" element={<AllMSPVendor handleViewMSP={handleViewMSP} handleUpdateMSP={handleUpdateMSP} />} />
//               <Route path="viewMSP" element={<MSPView msp={msp} />} />
//               <Route path="updateMSP" element={<MSPUpdateForm msp={msp} />} />
//             </>
//           )}
//           <Route
//             path="notifications"
//             element={
//               <NotificationPanel
//                 open={openDrawer}
//                 message={messages}
//                 removeNotification={removeNotification}
//                 removeNotifications={removeNotifications}
//               />
//             }
//           />
//         </Routes>
//       </Box>
//     </Box>
//   );
// };

// export default DashboardCompany;


///new code 

import React, { useEffect, useState } from "react";
import { Box, Divider, Typography, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Tooltip } from "@mui/material";
import { Routes, Route, useNavigate } from "react-router-dom";
import NewCSQs from "./NewCSQs/newCSQs";
// SVG Icons
import { ReactComponent as PrepareRFQIcon } from "../SVG/edit-message_16866128.svg";
import { ReactComponent as QuoteIcon } from "../SVG/message-dollar_9768566.svg";
import { ReactComponent as ProductIcon } from "../SVG/square-plus_9243326.svg";
import { ReactComponent as CSQIcon } from "../SVG/ballot-check_9821475.svg";
import { ReactComponent as POIcon } from "../SVG/purchase-order-svgrepo-com.svg";
import { ReactComponent as AcknowledgementIcon } from "../SVG/library.svg";
import { ReactComponent as MSPIcon } from "../SVG/msp.svg";
import { ReactComponent as ProjectIcon } from "../SVG/project-diagram-svgrepo-com.svg";
// Components
import ResponsiveAppBar from "./Navbar/navbar";
import DashboardCard from "./dashboardCard";
import NotificationPanel from "./Notifications/notificationPanel";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

// Pages
import PrepareRFQ from "./prepareRFQ/prepareRFQ";
import ViewRFQ from "./prepareRFQ/viewRFQ";
import AddProject from "./Project/addProject";
import AddProduct from "./Product/addProduct";
import GenerateCSQ from "./CSQ/generateCSQ";
import Quotation from "./Quotation/responseToRFQ";
import ViewQuotation from "./Quotation/viewQuote";
import NewQuotes from "./NewQuotes/newQuotes";
import NewRFQs from "./NewRFQ's/newRFQs";
import PurchaseOrder from "./PurchaseOrder/purchaseOrder";
import NewPO from "./NewPO/newPO";
import ViewPO from "./PurchaseOrder/viewPO";
import ViewPOVendor from "./PurchaseOrder/viewPOVendor";
import POAcknowledgement from "./PurchaseOrder/acknowlegdement";
import POAcceptanceLetter from "./PurchaseOrder/acknowlegdementAdd";
import NewAcknowledgement from "./AllPOAcknowledgement/newAcknowledgement";
import VendorMSPForm from "./MSP/vendorMSPForm";
import PurchaserMSPUpdateForm from "./MSP/adminMSPForm";
import MSPUpdateForm from "./MSP/adminMSPForm";
import AllMSPVendor from "./MSP/allMSPVendor";
import MSPView from "./MSP/viewMSP";
import Vendors from "./Vendors/vendors";
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import AssessmentIcon from '@mui/icons-material/Assessment';

// Services
import { getNewlyRegisteredVendors } from "../Services/Vendor/vendor.service";
import MiniVariantDrawer from "./Navbar/sidebar";
import LogsView from "./MSP/viewLogs";
import PaymentGateway from "./Payment/paymentGateway";
import CreateMeeting from "./Conference/meet";
import ChatbotWidget from "./Chatbot/chatbot";
import VendorKYCUpload from "./VendorKYC/vendorKYCUpload";
import VendorKYCView from "./VendorKYC/viewVendorDocs";
import ShippingMaterial from "./Shipping/shipping";
import NewShipment from "./NewShipments/newShipments";
import ViewShipment from "./Shipping/viewShipment";
import ReportDashboard from "./Reports/reports";

const drawerWidth = 240;
const miniDrawerWidth = 64;

const DashboardCompany = () => {
  const navigate = useNavigate();
  const role = sessionStorage.getItem("role");
  const [selectedCard, setSelectedCard] = useState("");
  const [newUsers, setNewUsers] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [messages, setMessages] = useState([]);
  const [rfq, setRFQ] = useState(null);
  const [quote, setQuote] = useState(null);
  const [PO, setPO] = useState(null);
  const [msp, setMsp] = useState(null);
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState(null);

  // Fetch New Vendors
  useEffect(() => {
    const fetchVendors = async () => {
      const response = await getNewlyRegisteredVendors();
      setNewUsers(response?.length || 0);
    };
    fetchVendors();
  }, []);

  // Notification Logic
  useEffect(() => {
    if (newUsers && newUsers > 0) {
      const newMessage = {
        text: `New Vendor Registered: ${newUsers} vendor${newUsers > 1 ? "s" : ""}`,
        timestamp: new Date(),
      };
      setMessages((prev) =>
        prev.some((msg) => msg.text === newMessage.text)
          ? prev
          : [...prev, newMessage]
      );
    }
  }, [newUsers]);

  // Navigation Handlers
  const handleCardClick = (key) => {
    setSelectedCard(key);
    navigate(`/Home/${key}`);
  };

  const handleNotificationClick = (key) => {
    setOpenDrawer(true);
    handleCardClick(key);
  };

  const removeNotification = (val) =>
    setMessages((prev) => prev.filter((item) => item.text !== val));

  const removeNotifications = () => setMessages([]);

  // Individual View Handlers
  const handleIndividualRFQ = (rfqData) => {
    setRFQ(rfqData);
    navigate(role === "ADMIN" ? "viewRFQ" : "quotation");
  };

  const handleIndividualRFQView = () => {
    // setSelectedCard('allQuotation');
    navigate("allQuotation");
  };

  const handleIndividualQuotation = (data) => {
    setQuote(data);
    // setSelectedCard('viewQuote');
    navigate("viewQuote");
  };

  const handleIndividualCSQ = (data) => {
    setQuote(data);
    // setSelectedCard('viewCSQ');
    navigate("viewCSQ");
  };

  const handleIndividualPO = (data) => {
    setQuote(data);
    // setSelectedCard('purchaseOrder');
    navigate("purchaseOrder");
  };

  const handleViewPO = (data) => {
    setPO(data);
    // setSelectedCard('viewPO');
    navigate("viewPO");
  };

  const handleAcknowledgement = (data) => {
    setPO(data);
    // setSelectedCard('acknowledgement');
    navigate("acknowledgement");
  };

  const handleViewAcknowledgement = (data) => {
    setPO(data);
    navigate("viewAcknowledgement");
  };

  const handleNewMSP = (data) => {
    setPO(data);
    navigate("createMSP");
  };

  const handleViewMSP = (data) => {
    setMsp(data);
    navigate("viewMSP");
  };

  const handleUpdateMSP = (data) => {
    setMsp(data);
    navigate("updateMSP");
  };

  const handleViewLogs = (data) => {
    setLogs(data);
    navigate("viewLogs")
  };

  const handleDocs = (data) => {
    setPO(data);
    navigate(role === "ADMIN" ? "viewVendorKYC" : "vendorKYC");
  };

  const handleShipping = (data) => {
    setPO(data);
    navigate(role === "ADMIN" ? "viewShipping" : "shipping");
  };

  const handleViewShipping = (data) => {
    setPO(data);
    navigate("viewShipping");
  };

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  // Card Config
  const adminCards = [
    { title: "Prepare RFQ", icon: PrepareRFQIcon, key: "prepareRFQ" },
    { title: "Quotations", icon: QuoteIcon, key: "allQuotation", badgeCount: newUsers },
    { title: "Add Products", icon: InventoryIcon, key: "addProducts" },
    { title: "Add Projects", icon: ProjectIcon, key: "addProjects" },
    { title: "RFQ's", icon: PrepareRFQIcon, key: "newRFQs" },
    { title: "CSQ's", icon: CSQIcon, key: "newCSQs" },
    { title: "PO's", icon: POIcon, key: "newPOs" },
    { title: "PO Acknowledgment", icon: AcknowledgementIcon, key: "allAcknowledgement" },
    { title: "All MSP", icon: MSPIcon, key: "allMSP" },
    { title: "All Shipments", icon: LocalShippingIcon, key: "newShipments" },
    { title: "Vendors", icon: PeopleIcon, key: "vendors" },
    { title: "Reports", icon: AssessmentIcon, key: "reports" },
  ];

  const vendorCards = [
    { title: "RFQ's", icon: PrepareRFQIcon, key: "newRFQs" },
    { title: "All Quotations", icon: QuoteIcon, key: "allQuotation", badgeCount: newUsers },
    { title: "PO's", icon: POIcon, key: "newPOs" },
    { title: "PO Acknowledgment", icon: AcknowledgementIcon, key: "allAcknowledgement" },
    { title: "All MSP", icon: MSPIcon, key: "allMSP" },
    { title: "Shipments", icon: LocalShippingIcon, key: "newShipments" },
  ];

  const cardsToRender = role === "ADMIN" ? adminCards : vendorCards;

  return (
    <Box display="flex" sx={{ height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar Drawer */}
      {/* <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#f5f5f5',
          },
        }}
      >
        <Box sx={{ overflow: 'auto', position: 'relative', top: 55 }}>
          <List sx={{ ml : 2, display : 'flex', flexDirection : 'column',gap : 2 }}>
            <Divider sx={{ ml : -3, }} />
            {cardsToRender.map(({ title, icon: Icon, key, badgeCount }) => (
              <ListItemButton
                key={key}
                selected={selectedCard === key}
                onClick={() => handleCardClick(key)}
                sx={{ width : 205}}
              >
                <ListItemIcon>
                  <Icon
                    width={24}
                    height={24}
                    style={{
                      fill: selectedCard === key ? "rgba(121, 15, 240, 0.77)" : "inherit",
                    }}
                  />
                </ListItemIcon>
                <ListItemText primary={title} />
                {badgeCount > 0 && (
                  <Box
                    sx={{
                      ml: 1,
                      backgroundColor: "#ff1744",
                      color: "#fff",
                      borderRadius: '50%',
                      width: 24,
                      height: 24,
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      fontSize: 12,
                    }}
                  >
                    {badgeCount}
                  </Box>
                )}
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer> */}

      <MiniVariantDrawer
        cardsToRender={cardsToRender}
        selectedCard={selectedCard}
        handleCardClick={handleCardClick}
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <ResponsiveAppBar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            ml: `${drawerWidth - 225}px`,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
          }}
        >
          <Box sx={{ p: 3 }}>
            {/* <ChatbotWidget /> */}
            <Routes>
              {role === "ADMIN" ? (
                <>
                  <Route path="prepareRFQ" element={<PrepareRFQ />} />
                  <Route path="allQuotation" element={<NewQuotes handleIndividualQuotation={handleIndividualQuotation} handleIndividualCSQ={handleIndividualCSQ} handleIndividualPO={handleIndividualPO} />} />
                  <Route path="viewQuote" element={<ViewQuotation combinedState={quote} />} />
                  <Route path="viewRFQ" element={<ViewRFQ combinedState={rfq} />} />
                  <Route path="newRFQs" element={<NewRFQs handleIndividualRFQ={handleIndividualRFQ} handleIndividualRFQView={handleIndividualRFQView} />} />
                  <Route path="addProjects" element={<AddProject />} />
                  <Route path="addProducts" element={<AddProduct />} />
                  <Route path="newCSQs" element={<NewCSQs handleIndividualCSQ={handleIndividualCSQ} />} />
                  <Route path="viewCSQ" element={<GenerateCSQ quote={quote} />} />
                  <Route path="purchaseOrder" element={<PurchaseOrder quote={quote} />} />
                  <Route path="newPOs" element={<NewPO handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} handleNewMSP={handleNewMSP} handleDocs={handleDocs} handleShipping={handleShipping} />} />
                  <Route path="newShipments" element={<NewShipment handleShipping={handleViewShipping} />} />
                  <Route path="allAcknowledgement" element={<NewAcknowledgement handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} />} />
                  <Route path="viewPO" element={<ViewPO combinedState={PO} />} />
                  <Route path="viewShipping" element={<ViewShipment PO={PO} />} />
                  <Route path="acknowledgement" element={<POAcknowledgement poData={PO} />} />
                  <Route path="ongoingMSP" element={<PurchaserMSPUpdateForm />} />
                  <Route path="vendors" element={<Vendors />} />
                  <Route path="allMSP" element={<AllMSPVendor handleViewMSP={handleViewMSP} handleUpdateMSP={handleUpdateMSP} handleViewLogs={handleViewLogs} />} />
                  <Route path="viewMSP" element={<MSPView msp={msp} />} />
                  <Route path="viewLogs" element={<LogsView logs={logs} />} />
                  <Route path="payment" element={<CreateMeeting />} />
                  <Route path="viewVendorKYC" element={<VendorKYCView PO={PO} />} />
                  {/* <Route path="chats" element={<ChatbotWidget />} /> */}
                  <Route path="/reports" element={<ReportDashboard />}/>
                </>
              ) : (
                <>
                  <Route path="newRFQs" element={<NewRFQs handleIndividualRFQ={handleIndividualRFQ} handleIndividualRFQView={handleIndividualRFQView} />} />
                  <Route path="quotation" element={<Quotation rfq={rfq} />} />
                  <Route path="allQuotation" element={<NewQuotes handleIndividualQuotation={handleIndividualQuotation} />} />
                  <Route path="viewQuote" element={<ViewQuotation combinedState={quote} />} />
                  <Route path="viewPO" element={<ViewPOVendor combinedState={PO} />} />
                  <Route path="newPOs" element={<NewPO handleViewPO={handleViewPO} handleAcknowledgement={handleAcknowledgement} handleMSP={handleNewMSP} handleDocs={handleDocs} handleShipping={handleShipping} />} />
                  <Route path="allAcknowledgement" element={<NewAcknowledgement handleViewPO={handleViewPO} handleAcknowledgement={handleViewAcknowledgement} />} />
                  <Route path="acknowledgement" element={<POAcceptanceLetter poData={PO} />} />
                  <Route path="viewAcknowledgement" element={<POAcknowledgement poData={PO} />} />
                  <Route path="createMSP" element={<VendorMSPForm PO={PO} />} />
                  <Route path="allMSP" element={<AllMSPVendor handleViewMSP={handleViewMSP} handleUpdateMSP={handleUpdateMSP} />} />
                  <Route path="viewMSP" element={<MSPView msp={msp} />} />
                  <Route path="updateMSP" element={<MSPUpdateForm msp={msp} />} />
                  <Route path="vendorKYC" element={<VendorKYCUpload PO={PO} />} />
                  <Route path="shipping" element={<ShippingMaterial PO={PO} />} />
                  <Route path="viewShipping" element={<ViewShipment PO={PO} />} />
                  <Route path="newShipments" element={<NewShipment handleShipping={handleViewShipping} />} />
                </>
              )}
              <Route
                path="notifications"
                element={
                  <NotificationPanel
                    open={openDrawer}
                    message={messages}
                    removeNotification={removeNotification}
                    removeNotifications={removeNotifications}
                  />
                }
              />
            </Routes>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardCompany;
