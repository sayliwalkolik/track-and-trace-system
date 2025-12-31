import React, { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Divider,
    Box,
    CircularProgress,
    Alert,
    Stack,
    Grid,
    Paper,
} from "@mui/material";
import { getLocationName, getVendorDocs } from "../../Services/VendorDocs/vendorDocs.service";
import FileDisplayComponent from "./pdgDialog";

const VendorKYCView = ({ PO }) => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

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
            setFiles(filesWithLocation || []);

        } catch (err) {
            setError("Unable to load vendor documents. Please try again later.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVendorDocs();
    }, [PO]);

    return (
        <Card
            sx={{
                border: "1px solid #E0E0E0",
                boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
                backgroundColor: "white",
                maxWidth: 900,
                margin: "auto",
                mt: 5,
                borderRadius: 3,
                overflow: "hidden",
            }}
        >
            {/* Card Header */}
            <Box
                sx={{
                    backgroundColor: "#F9FAFB",
                    px: 3,
                    py: 2,
                    borderBottom: "1px solid #E5E7EB",
                }}
            >
                <Typography variant="h6" fontWeight="600">
                    Vendor Document Viewer
                </Typography>
            </Box>

            <CardContent>
                {/* PO Info Section */}
                <Stack spacing={1.2} mb={2}>
                    <Typography variant="body1">
                        <strong>PO Number:</strong> {PO?.po_no || "N/A"}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Vendor:</strong> {PO?.vendor_firm || "N/A"}
                    </Typography>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                {/* Status Handling */}
                {loading && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                        <CircularProgress />
                    </Box>
                )}

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

               {!loading && !error && <Grid container spacing={2} mb={1}>
                    {files.map((file, index) => (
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
                </Grid>}


                {/* Documents Section */}
                {!loading && !error && (
                    <>
                        {/* <Typography
                            variant="subtitle1"
                            fontWeight="500"
                            gutterBottom
                            sx={{ mb: 2 }}
                        >
                            Attached Documents
                        </Typography> */}

                        {files.length > 0 ? (
                            <Grid container spacing={2}>
                                {/* {files.map((file, index) => (
                                    <Grid item md={4} key={index}>
                                        <FileDisplayComponent materialInfo={file} />
                                    </Grid>
                                ))} */}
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
                                <Typography variant="body1" gutterBottom>
                                    No documents available
                                </Typography>
                                <Typography variant="body2">
                                    This vendor has not uploaded any documents yet.
                                </Typography>
                            </Paper>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default VendorKYCView;

