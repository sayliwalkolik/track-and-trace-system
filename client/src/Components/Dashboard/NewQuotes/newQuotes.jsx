import React, { useEffect, useState } from 'react'
import { DataGrid } from "@mui/x-data-grid";
import {
    Box,
    Chip,
    Divider,
    IconButton,
    Paper,
    Tooltip,
    Typography,
} from "@mui/material";
import './newQuotes.css'
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getQuotations, getQuotationsByVendor, getQuoteStatus } from '../../Services/Quotation/quotation.service';
import logger from "react-logger";
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CSQIcon } from "../../SVG/purchase-order-svgrepo-com.svg";
import NotInterestedIcon from '@mui/icons-material/NotInterested';

const NewQuotes = ({ handleIndividualQuotation, handleIndividualCSQ, handleIndividualPO }) => {
    const [quotes, setQuotes] = useState([]);
    const navigate = useNavigate();
    const role = sessionStorage.getItem('role');
    const [quoteStatus, setQuoteStatus] = useState(null)

    const fetchQuotes = async () => {
        try {
            if (role === 'ADMIN') {
                const response = await getQuotations();
                console.log(response, 'qorew');
                const result = await validateQuoteAvailable(response);
                setQuotes(result);
            } else {
                const vendorId = sessionStorage.getItem('userId')
                const response = await getQuotationsByVendor(vendorId);
                console.log(response, 'qorew');
                const result = await validateQuoteAvailable(response);
                setQuotes(result);
            }

        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    }

    const handleQuote = (rfq) => {
        try {
            handleIndividualQuotation(rfq);
            // navigate('viewQuotation')
        } catch (error) {
            logger.error("Error fetching Individual RFQ:", error);
        }
    }

    const handleCSQ = (quote) => {
        try {
            handleIndividualCSQ(quote);
            // navigate('viewQuotation')
        } catch (error) {
            logger.error("Error fetching Individual RFQ:", error);
        }
    }

    const validateQuoteAvailable = async (quotes) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getQuoteStatus(vendorId, role);

            const quoteIdsWithPO = [];

            const result = quotes?.map((quote) => {
                const matched = response.find((resp) => resp.quotation_id === quote.quotation_id);
                const hasPO = matched ? Boolean(matched.po_id) : false;

                if (hasPO) {
                    quoteIdsWithPO.push(quote.quotation_id);
                }

                return {
                    ...quote,
                    hasPO,
                };
            });

            // if (quoteIdsWithPO?.length > 0) {
            //     setQuoteStatus((prev) => [
            //         ...new Set([...prev, ...quoteIdsWithPO]),
            //     ]);
            // }

            return result;
        } catch (error) {
            console.error(error);
            return [];
        }
    };

    useEffect(() => {
        fetchQuotes()
    }, [])

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    const columns = role === 'ADMIN' ? [
        {
            field: "rfq_no",
            headerName: "RFQ No",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_no",
            headerName: "Quote No",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_date",
            headerName: "Quote Date",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_validity",
            headerName: "Quote Validity",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "vendor_firm",
            headerName: "Vendor",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "total_estimate",
            headerName: "Estimate Amount",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) =>
                params.value ? (
                    <Chip
                        sx={{
                            bgcolor:
                                params.value === "INPROGRESS"
                                    ? "#dbf6e5" : params.value === "EXPIRED" ? "rgba(255, 86, 48, 0.16)" : "#cef2f6",
                            borderRadius: "6px",
                            color: params.value === "INPROGRESS" ? "#3ba274" : params.value === "EXPIRED" ? "rgb(183, 29, 24)" : "#5197F6",
                            "& .MuiChip-label": {
                                fontSize: ".95rem",
                                fontWeight: 700,
                                px: 1,
                                py: 0.25,
                            },
                            margin: "auto",
                        }}
                        size="small"
                        label={`${params.row.materialInfo[0].currency} ${params.value.toUpperCase()}`}
                    />
                ) : null,
        },
        {
            field: "delivery_date",
            headerName: "Delivery Date",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.row.materialInfo[0].deliveryDate}
                </Typography>
            ),
        },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                const currentDate = new Date();
                const validTillDate = new Date(params.row.quotation_validity);
                let status = "";

                if (params.row.hasPO) {
                    status = "CONVERTED";
                } else if (validTillDate >= currentDate) {
                    status = "NEW";
                } else {
                    status = "EXPIRED";
                }

                let chipStyles = {
                    CONVERTED: {
                        bgcolor: "#fff8e1",
                        color: "#f9a825",
                    },
                    NEW: {
                        bgcolor: "#dbf6e5",
                        color: "#3ba274",
                    },
                    EXPIRED: {
                        bgcolor: "rgba(255, 86, 48, 0.16)",
                        color: "rgb(183, 29, 24)",
                    },
                };

                return (
                    <Chip
                        sx={{
                            bgcolor: chipStyles[status]?.bgcolor,
                            borderRadius: "6px",
                            color: chipStyles[status]?.color,
                            "& .MuiChip-label": {
                                fontSize: ".75rem",
                                fontWeight: 700,
                                px: 1,
                                py: 0.25,
                            },
                            margin: "auto",
                        }}
                        size="small"
                        label={status.toUpperCase()}
                    />
                );
            },
        },
        {
            field: "view",
            headerName: "Actions",
            sortable: false,
            flex: 1,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => {
                const currentDate = new Date();
                const validTillDate = new Date(params.row.validtill);
                const isExpired = validTillDate < currentDate;
                const isRunning = params.row.hasPO;
                const isNew = !isExpired && !isRunning;

                // if (isExpired && !isRunning) return <Box sx={{ margin: "auto" }}>
                //     <Tooltip title="expired" arrow>
                //         <IconButton
                //             variant="contained"
                //             color="primary"
                //         // onClick={() => handleIndividualRFQ(params.row)}
                //         >
                //             <NotInterestedIcon
                //                 size={16}
                //                 style={{ fontWeight: "bolder" }}
                //             />
                //         </IconButton>
                //     </Tooltip>
                // </Box>;

                return (
                    <Box sx={{ margin: "auto" }}>
                        <Box>
                            <Tooltip title="view" arrow>
                                <IconButton
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleQuote(params.row)}
                                >
                                    <VisibilityIcon
                                        size={16}
                                        style={{ fontWeight: "bolder" }}
                                    />
                                </IconButton>
                            </Tooltip>
                            {isNew && <Tooltip title="PO" arrow>
                                <IconButton
                                    variant="contained"
                                    color="default"
                                    onClick={() => handleIndividualPO(params.row)}
                                >
                                    <CSQIcon
                                        size={16}
                                        style={{ color: "#F20505", fontWeight: "bolder", fill: "rgba(121, 15, 240, 0.77)", }}
                                    />
                                </IconButton>
                            </Tooltip>}
                        </Box>
                    </Box>
                )
            },
        },
    ] : [
        {
            field: "rfq_no",
            headerName: "RFQ No",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_no",
            headerName: "Quote No",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_date",
            headerName: "Quote Date",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "quotation_validity",
            headerName: "Quote Validity",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "vendor_firm",
            headerName: "Vendor",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        // {
        //     field: "rfq_id",
        //     headerName: "RFQ Id",
        //     flex: 1,
        //     editable: true,
        //     headerAlign: "center",
        //     headerClassName: "customHeader",
        //     cellClassName: "centeredCell",
        //     renderCell: (params) => (
        //         <Typography textAlign="center" margin="auto">
        //             {params.value}
        //         </Typography>
        //     ),
        // },
        {
            field: "project_name",
            headerName: "Project",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "total_estimate",
            headerName: "Estimate Amount",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) =>
                params.value ? (
                    <Chip
                        sx={{
                            bgcolor:
                                params.value === "INPROGRESS"
                                    ? "#dbf6e5" : params.value === "EXPIRED" ? "rgba(255, 86, 48, 0.16)" : "#cef2f6",
                            borderRadius: "6px",
                            color: params.value === "INPROGRESS" ? "#3ba274" : params.value === "EXPIRED" ? "rgb(183, 29, 24)" : "#5197F6",
                            "& .MuiChip-label": {
                                fontSize: ".95rem",
                                fontWeight: 700,
                                px: 1,
                                py: 0.25,
                            },
                            margin: "auto",
                        }}
                        size="small"
                        label={`${params.row.materialInfo[0].currency} ${params.value.toUpperCase()}`}
                    />
                ) : null,
        },
        {
            field: "delivery_date",
            headerName: "Delivery Date",
            flex: 1,
            editable: true,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.row.materialInfo[0].deliveryDate}
                </Typography>
            ),
        },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                const currentDate = new Date();
                const validTillDate = new Date(params.row.quotation_validity);
                let status = "";

                if (params.row.hasPO) {
                    status = "CONVERTED";
                } else if (validTillDate >= currentDate) {
                    status = "SENT";
                } else {
                    status = "EXPIRED";
                }

                let chipStyles = {
                    CONVERTED: {
                        bgcolor: "#fff8e1",
                        color: "#f9a825",
                    },
                    SENT: {
                        bgcolor: "#CEF2F6",
                        color: "#5197F6",
                    },
                    EXPIRED: {
                        bgcolor: "rgba(255, 86, 48, 0.16)",
                        color: "rgb(183, 29, 24)",
                    },
                };

                return (
                    <Chip
                        sx={{
                            bgcolor: chipStyles[status]?.bgcolor,
                            borderRadius: "6px",
                            color: chipStyles[status]?.color,
                            "& .MuiChip-label": {
                                fontSize: ".75rem",
                                fontWeight: 700,
                                px: 1,
                                py: 0.25,
                            },
                            margin: "auto",
                        }}
                        size="small"
                        label={status.toUpperCase()}
                    />
                );
            },
        },
        {
            field: "view",
            headerName: "Actions",
            sortable: false,
            flex: 1,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Box sx={{ margin: "auto" }}>
                    <Box>
                        <Tooltip title="view" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleQuote(params.row)}
                            >
                                <VisibilityIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        {/* <Tooltip title="reject" arrow>
                            <IconButton
                                variant="contained"
                                color="default"
                            // onClick={() => handleRejectVendor(params.row.vendor_id)}
                            >
                                <CloseIcon
                                    size={16}
                                    style={{ color: "#F20505", fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip> */}
                    </Box>
                </Box>
            ),
        },
    ];

    return (
        <div>
            <Box
                sx={{
                    width: "80%",
                    margin: "auto",
                    marginTop: "20px",
                    overflow: "hidden",
                }}
            >
                <Paper
                    sx={{
                        minHeight: "100%",
                        height: "100%",
                        width: "100%",
                        borderRadius: "1rem",
                        overflow: "hidden",
                        border: styles.thinBorder,
                    }}
                >
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", marginTop: "25px" }}
                    >
                        All Quotation's
                    </Typography>
                    <Divider sx={{ marginTop: "20px" }} />
                    <DataGrid
                        rows={quotes?.length ? quotes : []}
                        columns={columns}
                        getRowClassName={(params) => {
                            const validityDate = new Date(params.row.quotation_validity);
                            const currentDate = new Date();
                            const diffInDays = Math.ceil((validityDate - currentDate) / (1000 * 60 * 60 * 24));

                            if (diffInDays < 0) return 'row-expired';
                            if (diffInDays <= 7) return 'row-warning';
                            return 'row-valid';
                        }}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        getRowId={(row) => row?.quotation_id}
                        pageSizeOptions={[5]}
                        disableRowSelectionOnClick
                        loading={quotes?.length === 0}
                        sx={{
                            marginTop: "auto",
                            padding: "10px",
                            gap: "20px",
                            overflow: "hidden",
                            border: "none",
                        }}
                    // components={{
                    //   Scrollbar: ScrollableBox,
                    // }}
                    />
                </Paper>
            </Box>
        </div>
    )
}

export default NewQuotes
