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
  
  const ViewQuotation = ({ combinedState }) => {
    const userName = sessionStorage.getItem('userName');
    const address = sessionStorage.getItem('address');
    const contact = sessionStorage.getItem('contact');
    const email = sessionStorage.getItem('email');
  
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
          <Box sx={{ display: 'flex', alignContent: 'flex-start', flexDirection: 'column', margin: 'auto ', paddingX : 8 }}>
            <Typography textAlign="left" fontWeight="bold" variant="h6">
              {combinedState?.vendor_firm}
            </Typography>
            <Typography textAlign="left" fontWeight="bold" variant="h6">
              {combinedState?.address}
            </Typography>
            <Typography textAlign="left" fontWeight="bold" variant="h6">
              {combinedState?.phone}
            </Typography>
            <Typography textAlign="left" fontWeight="bold" variant="h6">
              {combinedState?.email}
            </Typography>
          </Box>
  
          <Box sx={{ padding: '20px' }}>
            <Box sx={{ bgcolor: "ButtonFace" }}>
              <Typography
                variant="h5"
                fontWeight="bold"
              // sx={{ bgcolor: "ButtonFace" }}
              >
                Quotation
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
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Vendor Name</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quotation Date</TableCell>
                       <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quotation Validity Date</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quotation No</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Project Name</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ textAlign: 'center' }}>{combinedState?.vendor_firm}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{combinedState?.quotation_date}</TableCell>
                       <TableCell sx={{ textAlign: 'center' }}>{combinedState?.quotation_validity}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>{combinedState?.quotation_no}</TableCell>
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
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Currency</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Estimated Amount</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Delivery Date</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Part Drawing</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {combinedState?.materialInfo?.sort((a, b) => a.productName.localeCompare(b.productName)).map((material, index) => (
                        <TableRow key={index}>
                          <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.productDesc}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.unitPrice}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.currency}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.estimatedAmount}</TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>{material.deliveryDate}</TableCell>
                          <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
                            <PdfDisplayComponent materialInfo={material} />
                          </Box>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Box>
          </Box>
          <Box sx={{ padding: "20px" }}>
            <Box sx={{ bgcolor: "ButtonFace" }}>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Terms Conditions
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                flexWrap: "wrap",
                justifyContent: "left",
                padding: '20px'
              }}
            >
              <Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Packaging & Forwarding
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.packaging_terms}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'left', alignContent: 'start' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Insurance
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.insurance_terms}
                </Typography>
              </Box>
              <Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Taxes
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.taxes}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'left', alignContent: 'start' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Payment
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.payment_terms}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'left', alignContent: 'start' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Inco
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.income_terms}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'left', alignContent: 'start' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: 'left' }}>
                    Others
                  </Typography>
                </Box>
                <Typography sx={{ textAlign: 'left' }}>
                  {combinedState?.other_terms}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <Button variant="contained" onClick={handleDownload}>
            Download
          </Button>
        </Box>
      </div>
    );
  };
  
  export default ViewQuotation;
  