import {
    Alert,
    Box,
    Button,
    Divider,
    Paper,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { details, termsConditions } from "./config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import PreparedRFQ from "./preparedPO";
import { addNewPO } from "../../Services/PurchaseOrder/po.service";

const PurchaseOrder = ({ quote }) => {
    const date = new Date().getFullYear() + '-' +
        (new Date().getMonth() + 1).toString().padStart(2, '0') + '-' +
        new Date().getDate().toString().padStart(2, '0');
    const userName = sessionStorage.getItem('userName');
    const [combinedState, setCombinedState] = useState({});
    const [isSaved, setIsSaved] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });
    const [terms, setTerms] = useState(null);
    const [discount, setDiscount] = useState(null);
    const [taxes, setTaxes] = useState(null);
    const [poNo,setPoNo] = useState(null);
    const [poDate,setPoDate] = useState(null);
    const [finalQuantity, setFinalQuantity] = useState(
        quote?.materialInfo?.map((mt) => ({
            materialId: mt?.materialId,
            quantity: parseFloat(mt?.quantity) || 0,
        })) || []
    );
    const [po, setPO] = useState(null);
    const [finalUnitPrice, setFinalUnitPrice] = useState(
        quote?.materialInfo?.map((mt) => ({
            materialId: mt?.materialId,
            unitPrice: parseFloat(mt?.unitPrice) || 0,
        })) || []
    );
    const [finalTotalPrice, setFinalTotalPrice] = useState([]);
    const totalAmt = (finalTotalPrice?.length) ? finalTotalPrice?.reduce((sum, material) => sum + Number(material.total), 0) : quote?.materialInfo?.reduce((sum, material) => sum + Number(material.estimatedAmount), 0)

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    console.log(finalQuantity, 'quote', finalUnitPrice);

    const handleSave = async () => {
        //  setIsSaved(true);
        const combined = {
            ...quote,
            terms,
            discount,
            taxes, totalAmt, poDate, finalQuantity, finalUnitPrice, finalTotalPrice, po,poNo
        };
        setCombinedState(combined);
        const response = await addNewPO(combined);
        console.log(response, 'response');

        if (response && response.message) {
            setIsSaved(true);
            setSnackbar({
                open: true,
                message: response.message,
                severity: "success",
            });
        } else {
            setSnackbar({
                open: true,
                message: response?.message || "Failed to add new PO",
                severity: "error",
            });
        }
    };

    const handleQuantityChange = (e, materialId) => {
        const quantity = parseFloat(e);

        setFinalQuantity((prev) => {
            const updated = prev.some((item) => item.materialId === materialId)
                ? prev.map((item) =>
                    item.materialId === materialId ? { ...item, quantity } : item
                )
                : [...prev, { materialId, quantity }];
            return updated;
        });
    };

    const handlePriceChange = (e, materialId) => {
        const price = parseFloat(e);

        setFinalUnitPrice((prev) => {
            const updated = prev.some((item) => item.materialId === materialId)
                ? prev.map((item) =>
                    item.materialId === materialId ? { ...item, unitPrice: price } : item
                )
                : [...prev, { materialId, unitPrice: price }];
            return updated;
        });
    };

    // const handleFileChange = (event) => {
    //     const { files } = event.target;
    //     if (!files) return;

    //     const fileReaders = [];
    //     const base64Files = [];

    //     Array.from(files).forEach((file) => {
    //         const reader = new FileReader();
    //         fileReaders.push(
    //             new Promise((resolve, reject) => {
    //                 reader.onload = () => {
    //                     const base64String = `data:${file.type};filename:${file.name};base64,` + reader.result.split(",")[1]; // Extract base64 part
    //                     const fileInfo = {
    //                         filename: file.name,
    //                         filetype: file.type,
    //                         base64String: base64String,
    //                     };
    //                     console.log(fileInfo,'info');

    //                     base64Files.push(fileInfo);
    //                     resolve();
    //                 };
    //                 reader.onerror = reject;
    //                 reader.readAsDataURL(file);
    //             })
    //         );
    //     });

    //      Promise.all(fileReaders)
    //   .then(() => {
    //      console.log(base64Files,'fl');
    //     setPO(base64Files);
    //   })
    //   .catch((error) => {
    //     console.error("Error converting file to base64:", error);
    //   });
    // };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0]; // Get only the first file
        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            const base64String = `data:${file.type};filename:${file.name};base64,` + reader.result.split(",")[1];

            const fileInfo = {
                filename: file.name,
                filetype: file.type,
                base64String: base64String,
            };

            console.log(fileInfo, 'info');
            setPO(fileInfo); // wrap in array if you're expecting an array in state
        };

        reader.onerror = (error) => {
            console.error("Error converting file to base64:", error);
        };

        reader.readAsDataURL(file);
    };

    useEffect(() => {
        if (Array.isArray(finalQuantity) && Array.isArray(finalUnitPrice)) {
            const totalPriceArr = finalQuantity.map((qtyObj) => {
                const priceObj = finalUnitPrice.find(
                    (item) => item.materialId === qtyObj.materialId
                );

                const total =
                    priceObj && !isNaN(qtyObj.quantity) && !isNaN(priceObj.unitPrice)
                        ? qtyObj.quantity * priceObj.unitPrice
                        : 0;

                return {
                    materialId: qtyObj.materialId,
                    total: total
                };
            });
            setFinalTotalPrice(totalPriceArr);
        }
    }, [finalQuantity, finalUnitPrice]);



    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <div>
            {!isSaved ? (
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
                    <Box>
                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            sx={{ bgcolor: "ButtonFace" }}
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
                                        {quote?.vendor_firm}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.address}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.phone}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.email}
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
                                        {quote?.client_name}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.client_address}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.client_contact}
                                    </Typography>
                                    <Typography textAlign="left" fontWeight="bold">
                                        {quote?.client_email}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box> */}
                    {/* <Box sx={{ py: 2, px: 6 }}>
                        <Typography textAlign="left" fontWeight="bold">
                                            PO ID : {quote?.po_id}
                                        </Typography>
                                        <Typography textAlign="left" fontWeight="bold">
                                            PO Date : {quote?.po_date}
                                        </Typography>
                        <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap", }}>
                            <Box sx={{ alignItems: "start" }}>
                                <Typography textAlign="left" fontWeight="bold">
                                    {quote?.vendor_firm}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {quote?.address}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {quote?.phone}
                                </Typography>
                                <Typography textAlign="left" fontWeight="bold">
                                    {quote?.email}
                                </Typography>
                            </Box>
                        </Box>
                    </Box> */}
                    <Box sx={{ p : 1, display : 'flex', justifyContent : 'center', gap : 5}}>
                        <TextField
                            type="text"
                            name="poNo"
                            label="Po No"
                            variant="outlined"
                            required
                            margin="normal"
                            value={poNo}
                            // multiline
                            // rows={12}
                            onChange={(e) => setPoNo(e.target.value)}
                            sx={{
                                marginTop: 2,
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                },
                                width: 150,
                            }}
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />
                         <TextField
                            type="date"
                            name="poDate"
                            label="Po Date"
                            variant="outlined"
                            required
                            margin="normal"
                            value={poDate}
                            // multiline
                            // rows={12}
                            onChange={(e) => setPoDate(e.target.value)}
                            sx={{
                                marginTop: 2,
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                },
                                width: 150,
                            }}
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />
                    </Box>
                    <Box sx={{ paddingX: "20px" }}>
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
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Sr. No</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Name</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Product Description</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>UOM</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quote Quantity</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Quote Unit Price</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Final Quantity</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Final Unit Price</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Total Amount</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {quote?.materialInfo?.map((material, index) => (
                                                <TableRow key={index}>
                                                    <TableCell sx={{ textAlign: 'center' }}>{index + 1}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.productName}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.productDesc}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.UOM}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.quantity}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.unitPrice}</TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>  <TextField
                                                        type="number"
                                                        name="finalQuantity"
                                                        label="Final Quantity"
                                                        variant="outlined"
                                                        required
                                                        margin="normal"
                                                        value={finalQuantity?.[index]?.quantity}
                                                        // multilin
                                                        // rows={12}
                                                        onChange={(e) => handleQuantityChange(e.target.value, material.materialId)}
                                                        sx={{
                                                            marginTop: 2,
                                                            "& .MuiOutlinedInput-root": {
                                                                borderRadius: "10px",
                                                            },
                                                            width: 150,
                                                        }}
                                                        InputLabelProps={{
                                                            shrink: true,
                                                        }}
                                                    /></TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>  <TextField
                                                        type="number"
                                                        name="finalUnitPrice"
                                                        label="Final Unit Price"
                                                        variant="outlined"
                                                        required
                                                        margin="normal"
                                                        value={finalUnitPrice?.[index]?.unitPrice}
                                                        // multiline
                                                        // rows={12}
                                                        onChange={(e) => handlePriceChange(e.target.value, material.materialId)}
                                                        sx={{
                                                            marginTop: 2,
                                                            "& .MuiOutlinedInput-root": {
                                                                borderRadius: "10px",
                                                            },
                                                            width: 150,
                                                        }}
                                                        InputLabelProps={{
                                                            shrink: true,
                                                        }}
                                                    /></TableCell>
                                                    <TableCell sx={{ textAlign: 'center' }}>{material.currency} {(finalTotalPrice?.length) ? (finalTotalPrice?.[index]?.total) : (material?.quantity * material?.unitPrice)}</TableCell>
                                                </TableRow>
                                            ))}
                                            <TableRow>
                                                <TableCell colSpan={10} align="center">
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            margin: 'auto',
                                                        }}
                                                    >
                                                        <TextField
                                                            type="file"
                                                            name="po"
                                                            label="Select PO"
                                                            variant="outlined"
                                                            required
                                                            margin="normal"
                                                            onChange={(e) => handleFileChange(e)}
                                                            sx={{
                                                                "& .MuiOutlinedInput-root": {
                                                                    borderRadius: "10px",
                                                                },
                                                                maxWidth: 250,
                                                            }}
                                                            InputLabelProps={{
                                                                shrink: true,
                                                            }}
                                                        />
                                                    </Box>
                                                </TableCell>
                                            </TableRow>

                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'flex-start', flexWrap: 'wrap', width: '100%' }}>
                        <Box sx={{
                            display: "flex",
                            gap: "10px",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            flexDirection: 'column',
                        }}>
                            <Box sx={{ bgcolor: "ButtonFace" }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                    Terms & Conditions
                                </Typography>
                            </Box>
                            <TextField
                                type="text"
                                name="terms"
                                label="Terms & Conditions"
                                variant="outlined"
                                required
                                margin="normal"
                                value={terms}
                                multiline
                                rows={12}
                                onChange={(e) => setTerms(e.target.value)}
                                sx={{
                                    flexWrap: 'wrap',
                                    marginTop: 2,
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "10px",
                                    },
                                    width: 790,
                                }}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                            />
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
                                                $ {totalAmt}
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Taxes (%)</TableCell>
                                            <TableCell align="right">
                                                <TextField
                                                    type="number"
                                                    value={taxes}
                                                    onChange={(e) => setTaxes(e.target.value)}
                                                    size="small"
                                                    variant="outlined"
                                                    inputProps={{ min: 0 }}
                                                />
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Discount (%)</TableCell>
                                            <TableCell align="right">
                                                <TextField
                                                    type="number"
                                                    value={discount}
                                                    onChange={(e) => setDiscount(e.target.value)}
                                                    size="small"
                                                    variant="outlined"
                                                    inputProps={{ min: 0 }}
                                                />
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell><strong>Total</strong></TableCell>
                                            <TableCell align="right"><strong>$ {totalAmt + (totalAmt * (taxes / 100) - (totalAmt * (discount / 100)))}</strong></TableCell>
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
                    <Divider />
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "20px",
                            padding: "20px",
                        }}
                    >
                        <Button variant="contained" onClick={handleSave}>Float To Vendor</Button>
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
            ) : (
                <Box>
                    <PreparedRFQ combinedState={combinedState} />
                </Box>
            )}
        </div>
    );
};

export default PurchaseOrder;