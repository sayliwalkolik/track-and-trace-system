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

const PreparedRFQ = ({ combinedState }) => {

  // const handleDownload = () => {
  //   const input = document.getElementById("pdfContent");
  //   html2canvas(input).then((canvas) => {
  //     const imgData = canvas.toDataURL("image/png");
  //     const pdf = new jsPDF("p", "mm", "a4");
  //     const imgProps = pdf.getImageProperties(imgData);
  //     const pdfWidth = pdf.internal.pageSize.getWidth();
  //     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  //     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  //     pdf.save("RFQ.pdf");
  //   });
  // };

  console.log(combinedState, 'com');


  // const handleDownload = () => {
  //   const input = document.getElementById("pdfContent");

  //   // Adjust size and layout to ensure it fits the page
  //   const options = {
  //     margin: 0,
  //     filename: "RFQ.pdf",
  //     image: { type: "jpeg", quality: 0.98 },
  //     html2canvas: { scale: 2 },
  //     jsPDF: { unit: "cm", format: "a4", orientation: "landscape" },
  //   };

  //   html2pdf().set(options).from(input).toPdf().get("pdf").then((pdf) => {
  //     const totalPages = pdf.internal.getNumberOfPages();

  //     // Center content and handle large content
  //     for (let i = 1; i <= totalPages; i++) {
  //       pdf.setPage(i);
  //       const pageHeight = pdf.internal.pageSize.height;
  //       const contentHeight = pdf.internal.pageSize.getHeight();

  //       if (contentHeight > pageHeight) {
  //         pdf.internal.scaleFactor = pageHeight / contentHeight; // Adjust scaling
  //       }
  //     }
  //   }).save();
  // };

  const handleDownload = () => {
    const input = document.getElementById("pdfContent");

    const pdf = new jsPDF("p", "mm", "a4"); // A4 size in portrait mode
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    html2canvas(input, {
      scale: 2, // Higher resolution for better clarity
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");

      // Calculate image dimensions to fit exactly within the page
      const imgWidth = canvas.width / 10; // Convert canvas width to mm (approx)
      const imgHeight = (canvas.height / canvas.width) * pageWidth;

      // If the content height exceeds the page height, scale it to fit
      const finalHeight = imgHeight > pageHeight ? pageHeight : imgHeight;

      // Add image to the PDF
      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, finalHeight);
      pdf.save("RFQ.pdf");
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
              Request For Quotation (RFQ)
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
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>RFQ Date</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>RFQ No</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>RFQ Validity</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Project Name</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState.preparedBy}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState.date}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState.rfqNo}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState.validTill}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{combinedState.project?.project_name}</TableCell>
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
                      <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Part Drawing</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {combinedState.materialInfo.map((material, index) => (
                      <TableRow key={index}>
                        <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.productDescription}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell>
                        {/* <TableCell sx={{ textAlign: 'center', verticalAlign: 'middle' }}>
                          {Array.isArray(material.partDrawing) ? (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'center', // Center-align items horizontally
                                alignItems: 'center',    // Center-align items vertically
                                flexWrap: 'wrap',        // Wrap items to the next line if needed
                                gap: '8px',              // Add spacing between items
                                height: '100%',          // Ensure full height for vertical alignment
                              }}
                            >
                              {material?.partDrawing?.map((file, index) => (
                                <div
                                  key={index}
                                  style={{
                                    textAlign: 'center',
                                    display: 'flex',
                                    flexDirection: 'column', // Stack image and name vertically
                                    alignItems: 'center',
                                  }}
                                >
                                  {file?.filetype?.startsWith('image/') ? (
                                    // Render image preview
                                    <img
                                      src={(file.base64String)}
                                      alt={`Preview ${index}`}
                                      style={{
                                        width: '50px',
                                        height: '50px',
                                        objectFit: 'cover',
                                        borderRadius: '4px',
                                      }}
                                      onLoad={(e) => URL.revokeObjectURL(e.target.src)}
                                    />
                                  ) : (
                                    // Render file name as a download link for non-image files
                                    <a
                                      href={(file.base64String)}
                                      download={file.filename}
                                      style={{
                                        textDecoration: 'none',
                                        color: '#007bff',
                                        fontSize: '12px',
                                        marginTop: '8px',
                                      }}
                                    >
                                      {file.filename || `File ${index + 1}`}
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '100%',
                              }}
                            >
                              {material.partDrawing.filetype.startsWith('image/') ? (
                                <img
                                  src={(material.partDrawing.base64String)}
                                  alt="Preview"
                                  style={{
                                    width: '50px',
                                    height: '50px',
                                    objectFit: 'cover',
                                    borderRadius: '4px',
                                  }}
                                  onLoad={(e) => URL.revokeObjectURL(e.target.src)}
                                />
                              ) : (
                                <a
                                  href={(material.partDrawing.base64String)}
                                  download={material.partDrawing.filename}
                                  style={{ textDecoration: 'none', color: '#007bff' }}
                                >
                                  {material.partDrawing.filename || 'File'}
                                </a>
                              )}
                            </div>
                          )}
                        </TableCell> */}
                        <TableCell sx={{ textAlign: 'center', verticalAlign: 'middle' }}>
                          {Array.isArray(material.partDrawing) ? (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '8px',
                                height: '100%',
                              }}
                            >
                              {material?.partDrawing?.map((file, index) => (
                                <div
                                  key={index}
                                  style={{
                                    textAlign: 'center',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                  }}
                                >
                                  {file?.filetype?.startsWith('image/') ? (
                                    // Render image preview
                                    <img
                                      src={file.base64String}
                                      alt={`Preview ${index}`}
                                      style={{
                                        width: '50px',
                                        height: '50px',
                                        objectFit: 'cover',
                                        borderRadius: '4px',
                                      }}
                                    />
                                  ) : (
                                    // Render file name as a download link for non-image files
                                    <a
                                      href={file.base64String}
                                      download={file.filename}
                                      style={{
                                        textDecoration: 'none',
                                        color: '#007bff',
                                        fontSize: '12px',
                                        marginTop: '8px',
                                      }}
                                    >
                                      {file.filename || `File ${index + 1}`}
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '100%',
                              }}
                            >
                              {material.partDrawing.filetype.startsWith('image/') ? (
                                <img
                                  src={material.partDrawing.base64String}
                                  alt="Preview"
                                  style={{
                                    width: '50px',
                                    height: '50px',
                                    objectFit: 'cover',
                                    borderRadius: '4px',
                                  }}
                                />
                              ) : (
                                <a
                                  href={material.partDrawing.base64String}
                                  download={material.partDrawing.filename}
                                  style={{ textDecoration: 'none', color: '#007bff' }}
                                >
                                  {material.partDrawing.filename || 'File'}
                                </a>
                              )}
                            </div>
                          )}
                        </TableCell>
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

export default PreparedRFQ;
