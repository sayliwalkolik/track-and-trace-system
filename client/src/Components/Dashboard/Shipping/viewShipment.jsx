// import React, { useState } from "react";
// import {
//     Box,
//     Button,
//     Card,
//     CardContent,
//     Grid,
//     TextField,
//     Typography,
//     Divider,
//     Paper,
//     TableCell,
//     TableRow,
//     TableBody,
//     TableContainer,
//     Table,
//     TableHead,
//     Snackbar,
//     Alert,
// } from "@mui/material";
// import { details } from "../prepareRFQ/config";
// import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
// import { addNewShipping } from "../../Services/Shipping/shipping.service";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// const ViewShipment = ({ PO }) => {
//     const handleDownload = () => {
//         const input = document.getElementById("pdfContent");

//         const pdf = new jsPDF("p", "mm", "a4");
//         const pageWidth = pdf.internal.pageSize.getWidth();
//         const pageHeight = pdf.internal.pageSize.getHeight();

//         html2canvas(input, {
//             scale: 2,
//         }).then((canvas) => {
//             const imgData = canvas.toDataURL("image/png");
//             const imgWidth = canvas.width / 10;
//             const imgHeight = (canvas.height / canvas.width) * pageWidth;
//             const finalHeight = imgHeight > pageHeight ? pageHeight : imgHeight;
//             pdf.addImage(imgData, "PNG", 0, 0, pageWidth, finalHeight);
//             pdf.save(`Shipment_${PO.shipping_no}`);
//         });
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         },
//     };

//     return (
//         <Box display="flex" flexDirection='column' justifyContent="center" mt={4} px={2} m={'auto'}>
//             <Card
//                  id="pdfContent"
//                 sx={{
//                     ...styles.thinBorder,
//                     width: "100%",
//                     maxWidth: 900,
//                     //   boxShadow: 6,
//                     borderRadius: 3,
//                 }}
//             >
//                 <CardContent>
//                     <Box textAlign="center" mb={3}>
//                         <Typography variant="h5" fontWeight="bold">
//                             Shipping & Packaging
//                         </Typography>
//                         <Divider sx={{ mt: 1, mb: 2 }} />
//                     </Box>
//                     <Grid container spacing={3} mb={3}>
//                         <Grid item xs={12} md={6}>
//                             <Paper
//                                 variant="outlined"
//                                 sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
//                             >
//                                 <Typography
//                                     variant="subtitle1"
//                                     fontWeight="bold"
//                                     gutterBottom
//                                     color="primary"
//                                 >
//                                     Supplier Information
//                                 </Typography>
//                                 {/* <Typography variant="body2">{PO.po_no}</Typography> */}
//                                 <Typography variant="body2">{PO.vendor_firm}</Typography>
//                                 <Typography variant="body2">{PO.address}</Typography>
//                                 <Typography variant="body2">{PO.phone}</Typography>
//                                 <Typography variant="body2">{PO.email}</Typography>
//                             </Paper>
//                         </Grid>
//                         <Grid item xs={12} md={6}>
//                             <Paper
//                                 variant="outlined"
//                                 sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
//                             >
//                                 <Typography
//                                     variant="subtitle1"
//                                     fontWeight="bold"
//                                     gutterBottom
//                                     color="primary"
//                                 >
//                                     Client Information
//                                 </Typography>
//                                 <Typography variant="body2">{details.CONTACT_NAME}</Typography>
//                                 <Typography variant="body2">
//                                     {details.CONTACT_ADDRESS}
//                                 </Typography>
//                                 <Typography variant="body2">{details.PHONE}</Typography>
//                                 <Typography variant="body2">{details.EMAIL_ADDRESS}</Typography>
//                             </Paper>
//                         </Grid>
//                     </Grid>
//                     <Divider sx={{ mb: 3 }} />
//                     {/* <form onSubmit={handleSubmit}> */}
//                     <Grid container spacing={2}>

//                         <Grid item xs={12} sm={4}>
//                             <TextField
//                                 fullWidth
//                                 label="PO Number"
//                                 name="poNo"
//                                 value={PO.po_no}
//                                 // onChange={handleChange}
//                                 required
//                                 disabled
//                             />
//                         </Grid>
//                         <Grid item xs={12} sm={4}>
//                             <TextField
//                                 fullWidth
//                                 label="Shipping Number"
//                                 // name="trackingNumber"
//                                 value={PO.shipping_no}
//                                 // onChange={handleChange}
//                                 required
//                                 disabled
//                             />
//                         </Grid>
//                         <Grid item xs={12} sm={4}>
//                             <TextField
//                                 fullWidth
//                                 type="date"
//                                 label="Shipping Date"
//                                 // name="shippingDate"
//                                 value={PO.shipping_date}
//                                 // onChange={handleChange}
//                                 InputLabelProps={{ shrink: true }}
//                                 required
//                                 disabled
//                             />
//                         </Grid>
//                         <Grid item xs={12}>
//                             <TextField
//                                 fullWidth
//                                 label="Shipping Address"
//                                 // name="shippingAddress"
//                                 value={PO.shipping_address}
//                                 // onChange={handleChange}
//                                 multiline
//                                 rows={3}
//                                 required
//                                 disabled
//                             />
//                         </Grid>
//                         <Grid item xs={12}>
//                             <TableContainer sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}>
//                                 {/* <Box sx={{ bgcolor: "ButtonFace" }}>
//                                     <Typography variant="h6" sx={{ fontWeight: "bold" }}>
//                                         Material Info
//                                     </Typography>
//                                 </Box> */}
//                                 <Table sx={{ minWidth: 650 }} aria-label="simple table">
//                                     <TableHead>
//                                         <TableRow>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Sr. No</TableCell>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Name</TableCell>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Description</TableCell>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>UOM</TableCell>
//                                             {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell> */}
//                                             {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell> */}
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell>
//                                             <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Total Amount</TableCell>
//                                         </TableRow>
//                                     </TableHead>
//                                     <TableBody>
//                                         {PO?.materialInfo.sort((a, b) => a.productName.localeCompare(b.productName)).map((material, index) => (
//                                             <TableRow key={index}>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{index + 1}</TableCell>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.productDesc}</TableCell>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
//                                                 {/* <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell> */}
//                                                 {/* <TableCell sx={{ textAlign: 'center' }}>{material.unitPrice}</TableCell> */}
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.finalQuantity}</TableCell>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.finalUnitPrice}</TableCell>
//                                                 <TableCell sx={{ textAlign: 'center' }}>{material.finalTotal}</TableCell>
//                                             </TableRow>
//                                         ))}
//                                     </TableBody>
//                                 </Table>
//                             </TableContainer>
//                         </Grid>
//                     </Grid>
//                     {/* </form> */}
//                 </CardContent>
//             </Card>
//             <Box sx={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
//                 <Button variant="contained" onClick={handleDownload}>
//                     Download
//                 </Button>
//             </Box>
//         </Box>
//     );
// };

// export default ViewShipment;

import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Grid,
    TextField,
    Typography,
    Divider,
    Paper,
    TableCell,
    TableRow,
    TableBody,
    TableContainer,
    Table,
    TableHead,
} from "@mui/material";
import { details } from "../prepareRFQ/config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ViewShipment = ({ PO }) => {
    const [trackingLink, setTrackingLink] = useState("");
    const handleDownload = () => {
        const input = document.getElementById("pdfContent");
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();

        html2canvas(input, { scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            const imgWidth = pageWidth - 20; // margins
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
            pdf.save(`Shipment_${PO.shipping_no}.pdf`);
        });
    };


    const shipmentPartners = [
        { name: "DHL", baseUrl: "https://www.dhl.com/track?num=" },
        { name: "FedEx", baseUrl: "https://www.fedex.com/fedextrack/?trknbr=" },
        { name: "Blue Dart", baseUrl: "https://bluedart.com/tracking?trackno=" },
        { name: "DTDC", baseUrl: "https://www.dtdc.in/tracking.asp?cnno=" },
    ];

    useEffect(() => {
        const partner = shipmentPartners.find(
        (p) => p.name === PO?.shipping_partner
    );
    if (partner) {
        setTrackingLink(`${partner.baseUrl}${PO?.shipping_no}`);
    }

    },[PO])
    

    const styles = {
        thinBorder: {
            border: "1px solid #E0E0E0",
            backgroundColor: "#fff",
        },
    };

    return (
        <Box display="flex" flexDirection="column" alignItems="center" mt={4} px={2}>
            <Card
                id="pdfContent"
                sx={{
                    ...styles.thinBorder,
                    width: "100%",
                    maxWidth: 900,
                    borderRadius: 3,
                    p: 2,
                }}
            >
                <CardContent>
                    {/* Header with Logo */}
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                        <Box>
                            <Typography variant="h6" fontWeight="bold" color="primary">
                                Shipment Details
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight='bold'>
                                {PO?.shipping_no}
                            </Typography>
                        </Box>
                        <Box>
                            <img src={logo} alt="Company Logo" style={{ height: 50 }} />
                        </Box>
                    </Box>

                    <Divider sx={{ mb: 3 }} />

                    {/* Supplier & Client Info */}
                    <Grid container spacing={3} mb={3}>
                        <Grid item xs={12} md={6}>
                            <Paper
                                variant="outlined"
                                sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
                            >
                                <Typography variant="subtitle1" fontWeight="bold" gutterBottom color="primary">
                                    Supplier Information
                                </Typography>
                                <Typography variant="body2">{PO?.vendor_firm}</Typography>
                                <Typography variant="body2">{PO?.address}</Typography>
                                <Typography variant="body2">📞 {PO?.phone}</Typography>
                                <Typography variant="body2">✉ {PO?.email}</Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Paper
                                variant="outlined"
                                sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
                            >
                                <Typography variant="subtitle1" fontWeight="bold" gutterBottom color="primary">
                                    Client Information
                                </Typography>
                                <Typography variant="body2">{details.CONTACT_NAME}</Typography>
                                <Typography variant="body2">{details.CONTACT_ADDRESS}</Typography>
                                <Typography variant="body2">📞 {details.PHONE}</Typography>
                                <Typography variant="body2">✉ {details.EMAIL_ADDRESS}</Typography>
                            </Paper>
                        </Grid>
                    </Grid>

                    <Divider sx={{ mb: 3 }} />

                    {/* Shipment Info */}
                    <Grid container spacing={2} mb={3}>
                        <Grid item xs={12} sm={4}>
                            <TextField
                                fullWidth
                                label="PO Number"
                                value={PO?.po_no}
                                disabled
                            />
                        </Grid>
                        <Grid item xs={12} sm={5}>
                            <TextField
                                fullWidth
                                label="Shipping Number"
                                value={PO?.shipping_no}
                                disabled
                            />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <TextField
                                fullWidth
                                type="date"
                                label="Shipping Date"
                                value={PO?.shipping_date}
                                InputLabelProps={{ shrink: true }}
                                disabled
                            />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <TextField
                                fullWidth
                                label="Shipping Partner"
                                value={PO?.shipping_partner}
                                disabled
                            />
                        </Grid>
                    </Grid>

                    {/* Material Info Table */}
                    <TableContainer
                        sx={{ borderRadius: 2, backgroundColor: "grey.50" }}
                    >
                        <Table sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow>
                                    {["Sr. No", "Product Name", "Description", "UOM", "Quantity", "Unit Price", "Total Amount"].map(
                                        (head) => (
                                            <TableCell
                                                key={head}
                                                sx={{ fontWeight: "bold", textAlign: "center", backgroundColor: "#f5f5f5" }}
                                            >
                                                {head}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {PO?.materialInfo
                                    .sort((a, b) => a.productName.localeCompare(b.productName))
                                    .map((material, index) => (
                                        <TableRow
                                            key={index}
                                            sx={{ "&:nth-of-type(odd)": { backgroundColor: "grey.100" } }}
                                        >
                                            <TableCell sx={{ textAlign: "center" }}>{index + 1}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.productName}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.productDesc}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.UOM}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.finalQuantity}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.finalUnitPrice}</TableCell>
                                            <TableCell sx={{ textAlign: "center" }}>{material.finalTotal}</TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    {trackingLink && (
                        <Box mt={3} textAlign="center">
                            <Typography variant="h6" color="primary">
                                Track Your Shipment:
                            </Typography>
                            <a href={trackingLink} target="_blank" rel="noopener noreferrer">
                                {trackingLink}
                            </a>
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* Download Button */}
            <Box mt={3}>
                <Button variant="contained" color="primary" onClick={handleDownload}>
                    Download PDF
                </Button>
            </Box>
        </Box>
    );
};

export default ViewShipment;
