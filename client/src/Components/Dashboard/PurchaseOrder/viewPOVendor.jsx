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

const ViewPOVendor = ({ combinedState }) => {

    console.log(combinedState, 'com');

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
            pdf.save(`PO_${combinedState.quotation_id}.pdf`);
        });
    };

    const finalPrice = Number(combinedState?.total_amount || 0) +
        (Number(combinedState?.total_amount || 0) * Number(combinedState?.taxes || 0) / 100) -
        (Number(combinedState?.total_amount || 0) * Number(combinedState?.discount || 0) / 100);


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
                <Box sx={{ bgcolor: "ButtonFace" }}>
                    <Typography
                        variant="h5"
                        fontWeight="bold"
                    // sx={{ bgcolor: "ButtonFace" }}
                    >
                        Purchase Order (PO)
                    </Typography>
                </Box>
                {/* <Box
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
                </Box> */}
                {/* <Box sx={{
                    display: 'flex', justifyContent: "space-between",
                    flexWrap: "wrap",
                }}>
                    <Box>
                        <Box sx={{ bgcolor: "ButtonFace", display: 'flex', justifyContent: 'center', width: '100%' }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold" }} textAlign='center' margin='auto'>
                                Vendor Info
                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap", paddingY: 1, paddingX: 17, }}>
                            <Box sx={{ alignItems: "start" }}>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.vendor_firm}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.address}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.phone}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.email}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-evenly",
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ bgcolor: "ButtonFace", display: 'flex', justifyContent: 'center', width: '100%' }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold" }} textAlign='center' margin='auto'>
                                Client Info
                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap", paddingY: 1, paddingX: 17 }}>
                            <Box sx={{ alignItems: "start" }}>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.client_name}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.client_address}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.client_contact}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {combinedState?.client_email}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box> */}
                {/* <Box sx={{ py: 2, px: 6 }}>
                    <Typography textAlign="left" fontWeight="bold">
                        PO ID : {combinedState?.po_id}
                    </Typography>
                    <Typography textAlign="left" fontWeight="bold">
                        PO Date : {combinedState?.po_date}
                    </Typography>
                    <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap", }}>
                        <Box sx={{ alignItems: "start" }}>
                            <Typography textAlign="left" fontWeight="bold">
                                {combinedState?.vendor_firm}
                            </Typography>
                            <Typography textAlign="left" fontWeight="bold">
                                {combinedState?.address}
                            </Typography>
                            <Typography textAlign="left" fontWeight="bold">
                                {combinedState?.phone}
                            </Typography>
                            <Typography textAlign="left" fontWeight="bold">
                                {combinedState?.email}
                            </Typography>
                        </Box>
                    </Box>
                </Box> */}
                <Box sx={{ padding: "20px" }}>
                    <Box sx={{ bgcolor: "ButtonFace" }}>
                        {/* <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            Material Info
                        </Typography> */}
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
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Sr. No</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Name</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Description</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>UOM</TableCell>
                                            {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell> */}
                                            {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell> */}
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Final Quantity</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Final Unit Price</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Final Total Amount</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {combinedState?.materialInfo.sort((a, b) => a.productName.localeCompare(b.productName)).map((material, index) => (
                                            <TableRow key={index}>
                                                <TableCell sx={{ textAlign: 'center' }}>{index + 1}</TableCell>
                                                <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
                                                <TableCell sx={{ textAlign: 'center' }}>{material.productDesc}</TableCell>
                                                <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
                                                {/* <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell> */}
                                                {/* <TableCell sx={{ textAlign: 'center' }}>{material.unitPrice}</TableCell> */}
                                                <TableCell sx={{ textAlign: 'center' }}>{material.finalQuantity}</TableCell>
                                                <TableCell sx={{ textAlign: 'center' }}>{material.finalUnitPrice}</TableCell>
                                                <TableCell sx={{ textAlign: 'center' }}>{material.finalTotal}</TableCell>
                                            </TableRow>
                                        ))}
                                        <TableRow>
                                            <TableCell colSpan={20} align="center">
                                                <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', marginBottom: 'auto', alignItems: 'center', gap: 5 }}>
                                                    <Typography variant="h6" fontWeight='bold'>PO File</Typography>
                                                    <PdfDisplayComponent materialInfo={combinedState?.po_file} />
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'flex-start', flexWrap: 'wrap', overflow: 'auto' }}>
                    <Box sx={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        flexDirection: 'column',
                        verticalAlign: 'top',
                    }}>
                        <Box sx={{ bgcolor: "ButtonFace", width: 900 }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold", flexWrap: 'wrap' }}>
                                Terms & Conditions
                            </Typography>
                        </Box>
                        <Typography sx={{ maxWidth: 925, }}>{combinedState?.terms}</Typography>
                    </Box>
                    <Box sx={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        flexDirection: 'column'
                    }}>
                        <Divider />
                        <TableContainer component={Paper}>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>Sub Total</TableCell>
                                        <TableCell align="right">
                                            $ {combinedState?.total_amount}
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Taxes (%)</TableCell>
                                        <TableCell align="right">
                                            <Typography>{combinedState?.taxes || 'NA'}</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Discount (%)</TableCell>
                                        <TableCell align="right">
                                            <Typography width={210}>{combinedState?.discount || 'NA'}</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell><strong>Total</strong></TableCell>
                                        {console.log(finalPrice, 'total')
                                        }
                                        <TableCell align="right"><strong>$ {finalPrice}</strong></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <Box sx={{ bgcolor: "ButtonFace", display: 'flex', flexDirection: 'column', justifyContent: 'center', }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                Authorised By
                            </Typography>
                        </Box>
                        <Box sx={{ alignItems: "center", margin: 'auto' }}>
                            <img
                                src={logo}
                                alt="Robot"
                                width="100%"
                                style={{ maxWidth: "700px", margin: "auto" }}
                            />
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

export default ViewPOVendor;
