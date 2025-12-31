import React, { useState } from 'react';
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
    Snackbar,
    Alert,
    Radio,
    Checkbox,
} from '@mui/material';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { details, termsConditions } from "./config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import html2pdf from "html2pdf.js";
import { addNewPO } from '../../Services/Acknowledgement/acknowledgement.service';


const POAcceptanceLetter = ({ poData }) => {
    // const {
    //     date,
    //     client_name,
    //     client_email,
    //     client_address,
    //     po_id,
    //     po_date,
    //     materialInfo,
    //     // totalValue,
    //     // deliveryDate,
    //     email,
    //     phone,
    //     vendor_firm,
    //     senderName,
    //     senderDesignation,
    //     po_no,
    //     currency
    // } = poData;
    
    const [isSaved, setIsSaved] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });
    const [selectedItems, setSelectedItems] = useState([]);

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

    const handleSave = async () => {
        if (selectedItems.length === 0) {
            setSnackbar({
                open: true,
                message: "Please select at least one item to approve.",
                severity: "error",
            });
            return;
        }

        const combined = {
            po_id : poData.po_id
            // items: selectedItems, // Include selected items in API payload
        };

        try {
            const response = await addNewPO(combined);
            console.log(response, 'response');

            if (response && response.message) {
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: "New PO Added Successfully",
                    severity: "success",
                });
            } else {
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: response?.message || "Failed to add new PO",
                    severity: "error",
                });
            }
        } catch (error) {
            console.error("Error saving PO:", error);
            setSnackbar({
                open: true,
                message: "An unexpected error occurred",
                severity: "error",
            });
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleCheckboxChange = (item) => {
        setSelectedItems((prevSelected) => {
            if (prevSelected.includes(item)) {
                // Remove item if already selected
                return prevSelected.filter((i) => i !== item);
            } else {
                // Add item if not selected
                return [...prevSelected, item];
            }
        });
    };

    const isChecked = (item) => selectedItems.includes(item);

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
                    {`${ackDate.getFullYear()}-${ackDate.getMonth() + 1}-${ackDate.getDate()}`}
                </Typography>

                <Box mt={4}>
                    <Typography>{details.CONTACT_NAME}</Typography>
                    <Typography>{details.CONTACT_ADDRESS}</Typography>
                    <Typography>{details.EMAIL_ADDRESS}</Typography>
                </Box>

                <Box mt={4}>
                    <Typography>Dear {details.CONTACT_NAME},</Typography>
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
                            <TableCell><strong>Approve</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {poData?.materialInfo?.sort((a, b) => a.productName.localeCompare(b.productName)).map((item, i) => (
                            <TableRow key={i}>
                                <TableCell>{item.productName}</TableCell>
                                <TableCell>{item.finalQuantity}</TableCell>
                                <TableCell>{item.currency}{item.finalUnitPrice}</TableCell>
                                <TableCell>{item.currency}{(item.finalTotal)}</TableCell>
                                <TableCell>
                                    <Checkbox
                                        checked={isChecked(item)}
                                        onChange={() => handleCheckboxChange(item)}
                                        color="primary"
                                        inputProps={{ 'aria-label': `Select row ${i}` }}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <Box mt={2}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        Total Order Value: {poData?.materialInfo[0]?.currency}{totalAmt}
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
                <Button variant="contained" onClick={handleSave}>
                    Save
                </Button>
            </Box>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default POAcceptanceLetter;
