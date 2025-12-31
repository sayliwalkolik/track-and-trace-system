import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { details, termsConditions } from "./config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import html2pdf from "html2pdf.js";
import PdfDisplayComponent from "./pdgDialog";

const ViewRFQ = ({ combinedState }) => {
  const userName = sessionStorage.getItem('userName');
  const address = sessionStorage.getItem('address');
  const contact = sessionStorage.getItem('contact');
  const email = sessionStorage.getItem('email');

  console.log(combinedState);

  const handleDownload = () => {
    const input = document.getElementById("pdfContent");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    html2canvas(input, {
      scale: 2,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = canvas.width / 10;
      const imgHeight = (canvas.height / canvas.width) * pageWidth;
      const finalHeight = imgHeight > pageHeight ? pageHeight : imgHeight;
      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, finalHeight);
      pdf.save("Quote.pdf");
    });
  };

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <div>
      <Box
        id="pdfContent"
        sx={{
          border: styles.thinBorder,
          alignItems: "center",
          margin: "auto",
          padding: "50px",
          width: "80%",
          borderRadius: "20px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-evenly",
            alignContent: "space-evenly",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignContent: "space-between",
              margin: "auto",
              gap: "50px",
              alignItems: "center",
            }}
          >
            <Box sx={{ alignItems: "start" }}>
              <Typography textAlign="left" fontWeight="bold">
                {details.CONTACT_NAME}
              </Typography>
              <Typography textAlign="left" fontWeight="bold">
                {details.CONTACT_ADDRESS}
              </Typography>
              <Typography textAlign="left" fontWeight="bold">
                {details.PHONE}
              </Typography>
              <Typography textAlign="left" fontWeight="bold">
                {details.EMAIL_ADDRESS}
              </Typography>
            </Box>
            <Box sx={{ alignItems: "end" }}>
              <img
                src={logo}
                alt="Robot"
                width="100%"
                style={{ maxWidth: "700px", margin: "auto" }}
              />
            </Box>
          </Box>
        </Box>
        <Box sx={{ padding: '20px' }}>
          <Box sx={{ bgcolor: "ButtonFace" }}>
            <Typography
              variant="h5"
              fontWeight="bold"
            // sx={{ bgcolor: "ButtonFace" }}
            >
              RFQ
            </Typography>
          </Box>
          <Box sx={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            padding: '20px'
          }}>
            <TableContainer component={Paper} sx={{ border: styles.thinBorder }}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Prepared By</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>RFQ No</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Valid Till</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Project Name</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState?.prepareby}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState?.date}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState?.rfq_no}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState?.validtill}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState?.project_name}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
        <Box sx={{ padding: "20px" }}>
          <Box sx={{ bgcolor: "ButtonFace" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Material Info
            </Typography>
          </Box>
          <Box>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                justifyContent: "center",
                padding: '20px'
              }}
            >
              <TableContainer component={Paper} sx={{ border: styles.thinBorder }}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Name</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Description</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>UOM</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Remaining Quantity</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Part Drawing</TableCell>
                    </TableRow>
                  </TableHead>
                  {/* <TableBody>
                    {combinedState?.materialInfo.map((material, index) => (
                      <TableRow key={index}>
                        <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.productDescription}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell>
                        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
                          <PdfDisplayComponent materialInfo={material} />
                        </Box>
                      </TableRow>
                    ))}
                  </TableBody> */}
                  <TableBody>
                    {combinedState?.materialInfo.sort((a, b) => a.productName.localeCompare(b.productName)).map((material, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          textDecoration: material.isMatch ? "line-through" : "none",
                          color: material.isMatch ? "gray" : "inherit",
                        }}
                      >
                        <TableCell sx={{ textAlign: "center" }}>
                          {material.productName}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                          {material.productDescription}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                          {material.UOM}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                          {material.quantity}
                        </TableCell>
                         <TableCell sx={{ textAlign: "center" }}>
                          {material.remainingQty}
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              marginTop: "auto",
                              marginBottom: "auto",
                            }}
                          >
                            <PdfDisplayComponent materialInfo={material} />
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        </Box>
        {/* <Box sx={{ padding: "20px" }}>
          <Box sx={{ bgcolor: "ButtonFace" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Selected Vendors
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              justifyContent: "center",
              padding: '20px'
            }}
          >
            <TableContainer component={Paper} sx={{ border: styles.thinBorder }}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor Name</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor Email</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor Phone</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor City</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor Firm Type</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {combinedState.selectedVendors.map((vendor, index) => (
                    <TableRow key={index}>
                      <TableCell sx={{ textAlign: 'center' }}>{vendor.vendor_firm}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{vendor.email}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{vendor.phone}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{vendor.city}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{vendor.firm_type}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box> */}
      </Box>
      <Box sx={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <Button variant="contained" onClick={handleDownload}>
          Download
        </Button>
      </Box>
    </div>
  );
};

export default ViewRFQ;
