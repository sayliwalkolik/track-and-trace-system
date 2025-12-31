// import React, { useEffect, useState } from "react";
// import {
//     Card,
//     CardContent,
//     Typography,
//     Button,
//     Grid,
//     Box,
//     TextField,
//     Divider,
//     Snackbar,
//     Alert,
// } from "@mui/material";
// import { addNewVendorDocs, getVendorDocs } from "../../Services/VendorDocs/vendorDocs.service";
// import FileDisplayComponent from "./pdgDialog";

// const VendorKYCUpload = ({ PO }) => {
//     const [files, setFiles] = useState([]);
//     const [fetchFiles, setFetchFiles] = useState(null);
//     const [isSaved, setIsSaved] = useState(false);
//     const [snackbar, setSnackbar] = useState({
//         open: false,
//         message: "",
//         severity: "info",
//     });

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!files.length) {
//             alert("Please upload at least one document.");
//             return;
//         }

//         const formData = new FormData();
//         files.forEach((file, index) => {
//             formData.append(`file_${index}`, file.base64String);
//         });

//         const poDocs = {
//             po_id: PO?.po_id,
//             files
//         }
//         const response = await addNewVendorDocs(poDocs);
//         await fetchVendorDocs()
//         if (response && response.message) {
//             setIsSaved(true);
//             setSnackbar({
//                 open: true,
//                 message: "New Documents Added Successfully",
//                 severity: "success",
//             });
//         } else {
//             setIsSaved(true);
//             setSnackbar({
//                 open: true,
//                 message: response?.message || "Failed to add new Documents",
//                 severity: "error",
//             });
//         }
//     };


//     const handleSnackbarClose = () => {
//         setSnackbar({ ...snackbar, open: false });
//     };

//     const handleFileChange = (e) => {
//         const { files } = e.target;

//         const fileReaders = [];
//         const base64Files = [];

//         Array.from(files).forEach((file) => {
//             const reader = new FileReader();
//             fileReaders.push(
//                 new Promise((resolve, reject) => {
//                     reader.onload = () => {
//                         const base64String =
//                             `data:${file.type};filename:${file.name};base64,` +
//                             reader.result.split(",")[1]; // Extract base64 part
//                         const fileInfo = {
//                             filename: file.name,
//                             filetype: file.type,
//                             base64String: base64String,
//                         };
//                         base64Files.push(fileInfo);
//                         resolve();
//                     };
//                     reader.onerror = reject;
//                     reader.readAsDataURL(file);
//                 })
//             );
//         });

//         Promise.all(fileReaders)
//             .then(() => {
//                 setFiles(base64Files);
//                 console.log("Base64 Files:", base64Files);
//             })
//             .catch((error) => {
//                 console.error("Error converting file to base64:", error);
//             });
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         },
//     };

//     const fetchVendorDocs = async () => {
//         try {
//             const response = await getVendorDocs(PO?.po_id);
//             console.log(response, 'file');
//             setFetchFiles(response);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         fetchVendorDocs();
//     }, [files]);

//     return (
//         <Card sx={{ ...styles.thinBorder, maxWidth: 600, margin: "auto", mt: 5 }}>
//             <CardContent>
//                 {/* Heading */}
//                 <Typography
//                     variant="h5"
//                     gutterBottom
//                     fontWeight="bold"
//                     sx={{ borderRadius: 3 }}
//                 >
//                     Vendor Document Upload
//                 </Typography>
//                 <Divider />
//                     <Typography>PO ID : {PO?.po_no}</Typography>
//                     <Typography>Vendor : {PO?.vendor_firm}</Typography>
//                     {/* <Typography>PO ID : {PO.po_no}</Typography> */}
//                 <Divider />
//                 <form onSubmit={handleSubmit}>
//                     <TextField
//                         type="file"
//                         name="files"
//                         label="Vendor Documents"
//                         variant="outlined"
//                         required
//                         margin="normal"
//                         onChange={handleFileChange}
//                         inputProps={{
//                             multiple: true,
//                         }}
//                         sx={{
//                             "& .MuiOutlinedInput-root": {
//                                 borderRadius: "10px",
//                             },
//                             maxWidth: 250,
//                         }}
//                         InputLabelProps={{
//                             shrink: true,
//                         }}
//                     />

//                     {/* Submit Button */}
//                     <Grid item xs={12}>
//                         <Box textAlign="center">
//                             <Button
//                                 variant="contained"
//                                 color="primary"
//                                 type="submit"
//                                 sx={{ mt: 2 }}
//                             >
//                                 Submit Documents
//                             </Button>
//                         </Box>
//                     </Grid>
//                 </form>
//             </CardContent>
//             <Box sx={{ ...styles.thinBorder, display: 'flex', justifyContent: 'center', margin: 'auto', }}>
//                 {fetchFiles?.map((file) => <FileDisplayComponent materialInfo={file} />)}
//             </Box>
//             <Snackbar
//                 open={snackbar.open}
//                 autoHideDuration={6000}
//                 onClose={handleSnackbarClose}
//                 anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//             >
//                 <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
//                     {snackbar.message}
//                 </Alert>
//             </Snackbar>
//         </Card>
//     );
// };

// export default VendorKYCUpload;

import React, { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    Box,
    Divider,
    Snackbar,
    Alert,
    CircularProgress,
    Stack,
    Paper,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Tooltip,
    IconButton,
} from "@mui/material";
import { addNewVendorDocs, getLocationName, getVendorDocs } from "../../Services/VendorDocs/vendorDocs.service";
import FileDisplayComponent from "./pdgDialog";
import MyLocationIcon from "@mui/icons-material/MyLocation";

const VendorKYCUpload = ({ PO }) => {
    const [files, setFiles] = useState([]);
    const [fetchFiles, setFetchFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });
    const [selectedProduct, setSelectedProduct] = useState('');
    const [selectedStage, setSelectedStage] = useState('');
    const [location, setLocation] = useState("");
    const [locationName, setLocationName] = useState('');

    const stageOptions = ["Stage 1", "Stage 2", "Stage 3"];
    const latitude = location?.split(',');
    console.log(latitude, 'lat');


    const fetchLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const { latitude, longitude } = { latitude: '18.58877', longitude: '73.67554' };
                    setLocation(`${latitude}, ${longitude}`);
                    const name = await getLocationName(latitude, longitude);
                    setLocationName(name);
                },
                (err) => {
                    console.error(err);
                    setLocation("Location access denied");
                }
            );
        } else {
            setLocation("Geolocation not supported");
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!files.length) {
            setSnackbar({
                open: true,
                message: "Please select at least one document !!!",
                severity: "warning",
            });
            return;
        }

        if (!PO?.po_id) {
            setSnackbar({
                open: true,
                message: "No Selected PO !!!",
                severity: "error",
            });
            return;
        }

        if (!selectedProduct) {
            setSnackbar({
                open: true,
                message: "No Selected Tag !!!",
                severity: "error",
            });
            return;
        }

        if (!selectedStage) {
            setSnackbar({
                open: true,
                message: "No Selected Stage !!!",
                severity: "error",
            });
            return;
        }

        if (!location) {
            setSnackbar({
                open: true,
                message: "Location Not detected !!!",
                severity: "error",
            });
            return;
        }

        try {

            const poDocs = { po_id: PO?.po_id, files, material_id: selectedProduct?.productId, stage: selectedStage, latitude: latitude?.[0], longitude: latitude?.[1]?.trim(' ') };
            const response = await addNewVendorDocs(poDocs);
            await fetchVendorDocs();

            if (response && response?.message) {
                setSnackbar({
                    open: true,
                    message: response?.message || "Documents uploaded successfully.",
                    severity: response?.message ? "success" : "error",
                });
            } else {
                setSnackbar({
                    open: true,
                    message: response?.message,
                    severity: response?.message ? "success" : "info",
                });
            }
        } catch (err) {
            setSnackbar({
                open: true,
                message: "Failed to upload documents. Please try again.",
                severity: "error",
            });
            console.error(err);
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleFileChange = (e) => {
        const { files } = e.target;
        const fileReaders = [];
        const base64Files = [];

        Array.from(files).forEach((file) => {
            const reader = new FileReader();
            fileReaders.push(
                new Promise((resolve, reject) => {
                    reader.onload = () => {
                        const base64String =
                            `data:${file.type};filename:${file.name};base64,` +
                            reader.result.split(",")[1];
                        base64Files.push({
                            filename: file.name,
                            filetype: file.type,
                            base64String,
                        });
                        resolve();
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                })
            );
        });

        Promise.all(fileReaders)
            .then(() => setFiles(base64Files))
            .catch((err) => console.error("Error converting file:", err));
    };

    const fetchVendorDocs = async () => {
        if (!PO?.po_id) return;
        setLoading(true);
        setError(null);
        try {
            const response = await getVendorDocs(PO.po_id);
            const filesWithLocation = await Promise.all(
                (response || []).map(async (file) => {
                    if (file.latitude && file.longitude) {
                        const locationName = await getLocationName(
                            file.latitude,
                            file.longitude
                        );
                        return { ...file, locationName };
                    }
                    return file;
                })
            );
            setFetchFiles(filesWithLocation || []);
            setSelectedProduct('');
            setSelectedStage('');
            setLocation('');
            setFiles([])
        } catch (err) {
            setError("Unable to fetch vendor documents.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVendorDocs();
    }, []);

    return (
        <Card
            sx={{
                border: "1px solid #E0E0E0",
                boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
                backgroundColor: "#fff",
                maxWidth: 900,
                margin: "auto",
                mt: 5,
                borderRadius: 3,
                overflow: "hidden",
            }}
        >
            <Box
                sx={{
                    backgroundColor: "#F9FAFB",
                    px: 3,
                    py: 2,
                    borderBottom: "1px solid #E5E7EB",
                }}
            >
                <Typography variant="h6" fontWeight="600">
                    Vendor Document Upload
                </Typography>
            </Box>

            <CardContent>
                {/* PO Info */}
                <Stack spacing={1} mb={3}>
                    <Typography variant="body1">
                        <strong>PO Number:</strong> {PO?.po_no || "N/A"}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Vendor:</strong> {PO?.vendor_firm || "N/A"}
                    </Typography>
                </Stack>

                <Divider sx={{ mb: 3 }} />
                <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mb: 2 }}>
                    {/* Product Dropdown */}
                    <FormControl sx={{ minWidth: 300, marginTop: 2 }}>
                        <InputLabel id="product-select-label">Tag No</InputLabel>
                        <Select
                            labelId="product-select-label"
                            value={selectedProduct}
                            onChange={(e) => setSelectedProduct(e.target.value)}
                            sx={{
                                borderRadius: "10px",
                            }}
                        >
                            {PO?.materialInfo?.map((option, index) => (
                                <MenuItem key={index} value={option}>
                                    {option?.productName}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Stage Dropdown */}
                    <FormControl sx={{ minWidth: 300, marginTop: 2 }}>
                        <InputLabel id="stage-select-label">Stage</InputLabel>
                        <Select
                            labelId="stage-select-label"
                            value={selectedStage}
                            onChange={(e) => setSelectedStage(e.target.value)}
                            sx={{
                                borderRadius: "10px",
                            }}
                        >
                            {stageOptions.map((option, index) => (
                                <MenuItem key={index} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {/* Location Icon Button */}
                    {!location && <Tooltip title="Get Current Location">
                        <IconButton
                            color="primary"
                            onClick={fetchLocation}
                            sx={{
                                marginTop: 2,
                                border: "1px solid #ccc",
                                borderRadius: "10px",
                            }}
                        >
                            <MyLocationIcon />
                        </IconButton>
                    </Tooltip>}

                    {/* Show fetched location */}
                    {location && (
                        <Typography variant="body2" sx={{ marginTop: 2 }}>
                            📍 {locationName}
                        </Typography>
                    )}
                </Box>

                <form onSubmit={handleSubmit}>
                    <Stack spacing={2} alignItems="center" display='flex'>
                        <Button
                            variant="outlined"
                            component="label"
                            sx={{ borderRadius: 2 }}
                        >
                            Select Documents
                            <input
                                type="file"
                                hidden
                                // multiple
                                onChange={handleFileChange}
                            />
                        </Button>

                        {files.length > 0 && (
                            <Typography variant="body2" color="text.secondary">
                                {files.length} file(s) ready for upload
                            </Typography>
                        )}

                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={!files.length && !selectedProduct && !selectedStage && !location}
                            sx={{ borderRadius: 2 }}
                        >
                            Submit Documents
                        </Button>
                    </Stack>
                </form>

                <Divider sx={{ my: 3 }} />

                {/* Uploaded Files */}
                <Typography
                    variant="subtitle1"
                    fontWeight="500"
                    gutterBottom
                    sx={{ mb: 2 }}
                >
                    Uploaded Documents
                </Typography>

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                        <CircularProgress />
                    </Box>
                ) : error ? (
                    <Alert severity="error">{error}</Alert>
                ) : fetchFiles?.length > 0 ? (
                    <Grid container spacing={2}>
                        {fetchFiles.map((file, index) => (
                            <Grid item md={4} key={index}>
                                <Paper
                                    variant="outlined"
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        borderColor: "#E0E0E0",
                                        backgroundColor: "#FAFAFA",
                                    }}
                                >
                                    <FileDisplayComponent materialInfo={file} />
                                    <Typography variant="body2">
                                        <strong>Tag:</strong> {file.product_name}
                                    </Typography>
                                    <Typography variant="body2">
                                        <strong>Stage:</strong> {file.stage}
                                    </Typography>
                                    {/* <Typography variant="body2">
                                    <strong>Latitude:</strong> {file.latitude}
                                </Typography>
                                <Typography variant="body2">
                                    <strong>Longitude:</strong> {file.longitude}
                                </Typography> */}
                                    <Typography variant="body2">
                                        <strong>Location:</strong>{" "}
                                        {file.locationName || `${file.latitude}, ${file.longitude}`}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Paper
                        variant="outlined"
                        sx={{
                            textAlign: "center",
                            py: 5,
                            borderRadius: 2,
                            borderColor: "#E0E0E0",
                            backgroundColor: "#FAFAFA",
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            No documents uploaded yet.
                        </Typography>
                    </Paper>
                )}
            </CardContent>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={handleSnackbarClose}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Card>
    );
};

export default VendorKYCUpload;
