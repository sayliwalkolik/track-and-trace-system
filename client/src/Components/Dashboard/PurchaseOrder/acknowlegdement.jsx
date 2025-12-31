// import React from 'react';
// import {
//     Box,
//     Typography,
//     Grid,
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableRow,
//     Paper,
//     Divider,
// } from '@mui/material';

// const POAcknowledgement = ({ combinedState }) => {
//     const {
//         po_id,
//         date,
//         vendor_firm,
//         materialInfo,
//         deliveryDate,
//         client_address,
//         contactPerson,
//     } = combinedState;

//     return (
//         <Paper sx={{ p: 4, maxWidth: 900, margin: 'auto' }}>
//             <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
//                 Purchase Order Acknowledgement
//             </Typography>
//             <Divider sx={{ my: 2 }} />
//             <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6}>
//                     <Typography variant="subtitle2">PO Number:</Typography>
//                     <Typography variant="body1">{po_id}</Typography>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                     <Typography variant="subtitle2">Date:</Typography>
//                     <Typography variant="body1">{date}</Typography>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                     <Typography variant="subtitle2">Vendor Name:</Typography>
//                     <Typography variant="body1">{vendor_firm}</Typography>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                     <Typography variant="subtitle2">Contact Person:</Typography>
//                     <Typography variant="body1">{vendor_firm}</Typography>
//                 </Grid>
//                 <Grid item xs={12}>
//                     <Typography variant="subtitle2">Delivery Address:</Typography>
//                     <Typography variant="body1">{client_address}</Typography>
//                 </Grid>
//                 <Grid item xs={12}>
//                     <Typography variant="subtitle2">Expected Delivery Date:</Typography>
//                     <Typography variant="body1">{materialInfo[0]?.deliveryDate}</Typography>
//                 </Grid>
//             </Grid>
//             <Divider sx={{ my: 2 }} />
//             <Typography variant="h6" gutterBottom>
//                 Item Details
//             </Typography>
//             <Table size="small">
//                 <TableHead>
//                     <TableRow>
//                         <TableCell>Sr No</TableCell>
//                         <TableCell>Item Name</TableCell>
//                         <TableCell>Quantity</TableCell>
//                         <TableCell>Rate</TableCell>
//                         <TableCell>Amount</TableCell>
//                     </TableRow>
//                 </TableHead>
//                 <TableBody>
//                     {materialInfo.map((item, index) => (
//                         <TableRow key={index}>
//                             <TableCell>{index + 1}</TableCell>
//                             <TableCell>{item.productName}</TableCell>
//                             <TableCell>{item.quantity}</TableCell>
//                             <TableCell>{item.unitPrice}</TableCell>
//                             <TableCell>{item.estimatedAmount}</TableCell>
//                         </TableRow>
//                     ))}
//                 </TableBody>
//             </Table>
//         </Paper>
//     );
// };

// export default POAcknowledgement;


import React from 'react';
import {
    Box,
    Typography,
    Grid,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Divider,
    Button,
} from '@mui/material';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { details, termsConditions } from "./config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import html2pdf from "html2pdf.js";

const POAcceptanceLetter = ({ poData }) => {

    const handleDownload = () => {
        const input = document.getElementById("pdfContent");

        const pdf = new jsPDF("p", "mm", "a4"); // A4 size in portrait mode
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
            pdf.save(`PO_Acknowledgement_${poData.po_id}.pdf`);
        });
    };

    const totalAmt = poData?.materialInfo?.reduce((sum, material) => sum + Number(material.finalTotal), 0);
    const ackDate = new Date();

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <Box>
            <Box id="pdfContent" sx={{ ...styles.thinBorder, maxWidth: 800, margin: 'auto', p: 4, fontFamily: 'serif', borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom textAlign="center">
                    PURCHASE ORDER ACCEPTANCE LETTER
                </Typography>
                <Divider />
                <Typography variant="body1" mt={4}>
                    {`${ackDate?.getFullYear()}-${ackDate?.getMonth() + 1}-${ackDate?.getDate()}`}
                </Typography>

                <Box mt={4}>
                    <Typography>{details.CONTACT_NAME}</Typography>
                    <Typography>{details.CONTACT_ADDRESS}</Typography>
                    <Typography>{details.EMAIL_ADDRESS}</Typography>
                </Box>

                <Box mt={4}>
                    <Typography>{details.CONTACT_NAME}</Typography>
                </Box>

                <Box mt={2}>
                    <Typography paragraph>
                        We are pleased to confirm the acceptance of your purchase order <strong>{poData?.po_no}</strong>, dated <strong>{poData?.po_date}</strong>, for the following items:
                    </Typography>
                </Box>

                {/* Table of items */}
                <Table sx={{ border: '1px solid #ccc' }} size="small">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell><strong>Item Name/Description</strong></TableCell>
                            <TableCell><strong>Quantity</strong></TableCell>
                            <TableCell><strong>Unit Price</strong></TableCell>
                            <TableCell><strong>Total Price</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {poData?.materialInfo?.sort((a, b) => a.productName.localeCompare(b.productName)).map((item, i) => (
                            <TableRow key={i}>
                                <TableCell>{item.productName}</TableCell>
                                <TableCell>{item.finalQuantity}</TableCell>
                                <TableCell>{item.currency}{item.finalUnitPrice}</TableCell>
                                <TableCell>{item.currency}{(item.finalTotal)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <Box mt={2}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        Total Order Value: {poData?.materialInfo?.[0]?.currency}{totalAmt + (totalAmt * (poData?.taxes / 100) - (totalAmt * (poData?.discount / 100)))}
                    </Typography>
                </Box>

                <Box mt={3}>
                    <Typography paragraph>
                        Please note that we will process your order promptly, and the estimated delivery date is <strong>{poData?.materialInfo[0]?.deliveryDate}</strong>. If there are any changes to your order or shipping instructions, please feel free to contact us at <strong>{poData?.email}</strong> or <strong>{poData?.phone}</strong>.
                    </Typography>

                    <Typography paragraph>
                        We appreciate your trust in us and look forward to a successful business partnership. Thank you for choosing <strong>{poData?.vendor_firm}</strong>.
                    </Typography>
                </Box>

                <Box mt={4}>
                    <Typography>Sincerely,</Typography>
                    <Box mt={1}>
                        {/* <Typography fontWeight="bold">{senderName || }</Typography> */}
                        <Typography>{'Sales Manager'}</Typography>
                        <Typography>{poData?.vendor_firm}</Typography>
                    </Box>
                </Box>
            </Box>
            <Box sx={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <Button variant="contained" onClick={handleDownload}>
                    Download
                </Button>
            </Box>
        </Box>
    );
};

export default POAcceptanceLetter;
