import React, { useState } from "react";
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
    Snackbar,
    Alert,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
} from "@mui/material";
import { details } from "../prepareRFQ/config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import { addNewShipping } from "../../Services/Shipping/shipping.service";
import { useNavigate } from "react-router-dom";
import ViewShipment from "./viewShipment";

const ShippingMaterial = ({ PO }) => {
    const [formData, setFormData] = useState({
        shipmentPartner: "",
        shippingDate: "",
        trackingNumber: "",
    });
    const [isSaved, setIsSaved] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });
    const navigate = useNavigate();
    const [trackingLink, setTrackingLink] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const shipmentPartners = [
        { name: "DHL", baseUrl: "https://www.dhl.com/track?num=" },
        { name: "FedEx", baseUrl: "https://www.fedex.com/fedextrack/?trknbr=" },
        { name: "Blue Dart", baseUrl: "https://www.bluedart.com/track?trackno=" },
        { name: "DTDC", baseUrl: "https://www.dtdc.in/tracking.asp?cnno=" },
    ];

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const shipment = {
                shipping_no: formData.trackingNumber,
                shipping_partner: formData.shipmentPartner,
                po_id: PO?.po_id,
                shipping_date: formData.shippingDate
            }
            const response = await addNewShipping(shipment);
            console.log(response);
            if (response && response.message) {
                const partner = shipmentPartners.find(
                    (p) => p.name === formData.shipmentPartner
                );
                if (partner) {
                    setTrackingLink(`${partner.baseUrl}${formData.trackingNumber}`);
                }
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: "New Shipment Added Successfully",
                    severity: "success",
                });
                <ViewShipment PO={formData} />
                // navigate('/Home/viewShipping')
            } else {
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: response?.message || "Failed to add new Shipment",
                    severity: "error",
                });
            }

        } catch (error) {
            console.error(error);
        }
    };

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <Box display="flex" justifyContent="center" mt={4} px={2}>
            <Card
                sx={{
                    ...styles.thinBorder,
                    width: "100%",
                    maxWidth: 900,
                    //   boxShadow: 6,
                    borderRadius: 3,
                }}
            >
                <CardContent>
                    <Box textAlign="center" mb={3}>
                        <Typography variant="h5" fontWeight="bold">
                            Shipping & Packaging
                        </Typography>
                        <Divider sx={{ mt: 1, mb: 2 }} />
                    </Box>
                    <Grid container spacing={3} mb={3}>
                        <Grid item xs={12} md={6}>
                            <Paper
                                variant="outlined"
                                sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    gutterBottom
                                    color="primary"
                                >
                                    Supplier Information
                                </Typography>
                                {/* <Typography variant="body2">{PO.po_no}</Typography> */}
                                <Typography variant="body2">{PO?.vendor_firm}</Typography>
                                <Typography variant="body2">{PO?.address}</Typography>
                                <Typography variant="body2">{PO?.phone}</Typography>
                                <Typography variant="body2">{PO?.email}</Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Paper
                                variant="outlined"
                                sx={{ p: 2, borderRadius: 2, backgroundColor: "grey.50" }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    gutterBottom
                                    color="primary"
                                >
                                    Client Information
                                </Typography>
                                <Typography variant="body2">{details.CONTACT_NAME}</Typography>
                                <Typography variant="body2">
                                    {details.CONTACT_ADDRESS}
                                </Typography>
                                <Typography variant="body2">{details.PHONE}</Typography>
                                <Typography variant="body2">{details.EMAIL_ADDRESS}</Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                    <Divider sx={{ mb: 3 }} />
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={2}>

                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    label="PO Number"
                                    name="poNo"
                                    value={PO?.po_no}
                                    onChange={handleChange}
                                    required
                                    disabled
                                />
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    label="Tracking Number"
                                    name="trackingNumber"
                                    value={formData?.trackingNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Shipping Date"
                                    name="shippingDate"
                                    value={formData?.shippingDate}
                                    onChange={handleChange}
                                    InputLabelProps={{ shrink: true }}
                                    required
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth required>
                                    <InputLabel>Shipment Partner</InputLabel>
                                    <Select
                                        name="shipmentPartner"
                                        value={formData.shipmentPartner}
                                        onChange={handleChange}
                                    >
                                        {shipmentPartners.map((partner, idx) => (
                                            <MenuItem key={idx} value={partner.name}>
                                                {partner.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Shipping Address"
                                    name="shippingAddress"
                                    value={formData?.shippingAddress}
                                    onChange={handleChange}
                                    multiline
                                    rows={3}
                                    required
                                />
                            </Grid> */}
                            <Grid item xs={12}>
                                <TableContainer component={Paper} sx={{ border: styles.thinBorder }}>
                                    <Box sx={{ bgcolor: "ButtonFace" }}>
                                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                            Material Info
                                        </Typography>
                                    </Box>
                                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                                        <TableHead>
                                            <TableRow>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Sr. No</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Name</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Description</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>UOM</TableCell>
                                                {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell> */}
                                                {/* <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell> */}
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quantity</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Unit Price</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Total Amount</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {PO?.materialInfo.sort((a, b) => a.productName.localeCompare(b.productName)).map((material, index) => (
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
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Grid>
                            <Grid item xs={12} display="flex" justifyContent="center" mt={2}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    sx={{ borderRadius: 2, px: 6 }}
                                >
                                    Submit
                                </Button>
                            </Grid>
                        </Grid>
                    </form>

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

export default ShippingMaterial;
