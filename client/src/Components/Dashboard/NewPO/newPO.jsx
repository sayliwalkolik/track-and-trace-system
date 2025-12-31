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
import './newPO.css'
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from '@mui/icons-material/Visibility';
import logger from "react-logger";
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CSQIcon } from "../../SVG/ballot-check_9821475.svg";
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import { getPOByVendor, getPOInspectionStatus, getPOs, getPOShipStatus, getPOStatus } from '../../Services/PurchaseOrder/po.service';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import ArticleIcon from '@mui/icons-material/Article';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const NewPO = ({ handleViewPO, handleAcknowledgement, handleMSP, handleDocs, handleShipping }) => {
    const [POs, setPOs] = useState([]);
    const role = sessionStorage.getItem('role');

    const fetchPO = async () => {
        try {
            if (role === 'ADMIN') {
                const response = await getPOs();
                const result = await validatePOAvailable(response);
                const merged = response.map(po => {
                    const extra = result.find(r => r.po_id === po.po_id) || {};
                    return { ...po, ...extra }; // merge extra data into the PO
                });
                console.log(result, 'poa');
                setPOs(result);
            } else {
                const vendorId = sessionStorage.getItem('userId')
                const response = await getPOByVendor(vendorId);
                console.log(response,'resp');
                
                const result = await validatePOAvailable(response);
                setPOs(result);
            }

        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    }

    const handlePO = (rfq) => {
        try {
            handleViewPO(rfq);
        } catch (error) {
            logger.error("Error fetching Individual PO:", error);
        }
    };

    const handleCreateMSP = (row) => {
        if (typeof handleMSP === 'function') {
            handleMSP(row);
        } else {
            console.error("msp is not a function", handleMSP);
        }
    };

    // const validatePOAvailable = async (quotes) => {
    //     try {
    //         const vendorId = sessionStorage.getItem("userId");
    //         const role = sessionStorage.getItem("role");
    //         const response = await getPOStatus(vendorId, role);
    //         const shipRes = await getPOShipStatus(vendorId, role);
    //         const insRes = await getPOInspectionStatus(vendorId, role);

    //         console.log(shipRes,'ship');


    //         const result = quotes?.map((quote) => {
    //             const matched = response.find((resp) => resp.po_id === quote.po_id);
    //             const shipMatched = shipRes.find((resp) => resp.po_id === quote.po_id);
    //             const insMatched = insRes.find((resp) => resp.po_id === quote.po_id);
    //             const hasAck = matched ? Boolean(matched.acknowledgement_id) : false;
    //             const hasShip = shipMatched ? Boolean(matched.shipping_id) : false;
    //             const hasIns = insMatched ? Boolean(matched.docs_id) : false;

    //             return {
    //                 ...quote,
    //                 hasAck,hasShip,hasIns
    //             };
    //         });

    //         return result;
    //     } catch (error) {
    //         console.error(error);
    //         return [];
    //     }
    // };

    const validatePOAvailable = async (quotes) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getPOStatus(vendorId, role);
            const shipRes = await getPOShipStatus(vendorId, role);
            const insRes = await getPOInspectionStatus(vendorId, role);

            const result = quotes?.map((quote) => {
                const matched = response?.find((resp) => resp.po_id === quote.po_id);
                const shipMatched = shipRes?.find((resp) => resp.po_id === quote.po_id);
                const insMatched = insRes?.find((resp) => resp.po_id === quote.po_id);

                const hasAck = matched ? Boolean(matched.acknowledgement_id) : false;
                const hasShip = shipMatched ? Boolean(shipMatched.shipping_id) : false;
                const hasIns = insMatched ? Boolean(insMatched.docs_id) : false;

                return {
                    ...quote,
                    hasAck,
                    hasShip,
                    hasIns,
                };
            });

            return result;
        } catch (error) {
            console.error(error);
            return [];
        }
    };

    useEffect(() => {
        fetchPO()
    }, []);

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    const columns = role === 'ADMIN' ? [
        {
            field: "po_no",
            headerName: "PO No",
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
            field: "po_date",
            headerName: "PO Date",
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
            field: "client_name",
            headerName: "Client",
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
            field: "total_amount",
            headerName: "Total Amount",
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
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                let status = "";

                if (params.row.hasAck && !params.row.hasShip && !params.row.hasIns) {
                    status = "ACKNOWLEDGED";
                } else if (params.row.hasShip) {
                    status = "SHIPPING";
                } else if (params.row.hasIns && !params.row.hasShip && params.row.hasAck) {
                    status = "INSPECTED";
                } else {
                    status = "SENT";
                }

                let chipStyles = {
                    ACKNOWLEDGED: {
                        bgcolor: "#fff8e1",
                        color: "#f9a825",
                    },
                    SENT: {
                        bgcolor: "#dbf6e5",
                        color: "#3ba274",
                    },
                    SHIPPING: {
                        bgcolor: "rgba(255, 86, 48, 0.16)",
                        color: "rgb(183, 29, 24)",
                    },
                    INSPECTED: {
                           bgcolor: "#CEF2F6",
                        color: "#5197F6",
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
                const isShip = params.row.shipping_no;

                return (<Box sx={{ margin: "auto" }}>
                    <Box>
                        <Tooltip title="view" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handlePO(params.row)}
                            >
                                <VisibilityIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="ViewVendorDocs" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleDocs(params.row)}
                            >
                                <ArticleIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        {/* {isShip && <Tooltip title="ViewShipping" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleShipping(params.row)}
                            >
                                <LocalShippingIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>} */}
                    </Box>
                </Box>)
            }
            ,
        },
    ] : [
        {
            field: "po_no",
            headerName: "PO No",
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
            field: "po_date",
            headerName: "PO Date",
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
        //     field: "client_name",
        //     headerName: "Client",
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
            field: "total_amount",
            headerName: "Total Amount",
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
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                let status = "";

                if (params.row.hasAck && !params.row.hasShip && !params.row.hasIns) {
                    status = "ACKNOWLEDGED";
                } else if (params.row.hasShip) {
                    status = "SHIPPING";
                } else if (params.row.hasIns && !params.row.hasShip && params.row.hasAck) {
                    status = "INSPECTED";
                } else {
                    status = "RECEIVED";
                }

                let chipStyles = {
                    ACKNOWLEDGED: {
                        bgcolor: "#fff8e1",
                        color: "#f9a825",
                    },
                    RECEIVED: {
                        bgcolor: "#dbf6e5",
                        color: "#3ba274",
                    },
                    SHIPPING: {
                        bgcolor: "rgba(255, 86, 48, 0.16)",
                        color: "rgb(183, 29, 24)",
                    },
                    INSPECTED: {
                           bgcolor: "#CEF2F6",
                        color: "#5197F6",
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
            // field: "ac",
            headerName: "Actions",
            sortable: false,
            // flex: 1,
            width : 250,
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
                                onClick={() => handlePO(params.row)}
                            >
                                <VisibilityIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="acknowledgement" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleAcknowledgement(params.row)}
                            >
                                <ThumbUpIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="createMSP" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleCreateMSP(params.row)}
                            >
                                <NoteAddIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="uploadDocs" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleDocs(params.row)}
                            >
                                <FileUploadIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="shipment" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => handleShipping(params.row)}
                            >
                                <LocalShippingIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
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
                        All PO's
                    </Typography>
                    <Divider sx={{ marginTop: "20px" }} />
                    <DataGrid
                        rows={POs?.length ? POs : []}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        getRowId={(row) => row?.po_id}
                        pageSizeOptions={[5]}
                        disableRowSelectionOnClick
                        loading={POs?.length === 0}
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

export default NewPO
