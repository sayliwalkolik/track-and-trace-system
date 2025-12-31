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
import { getAcknowledgements, getAcknowledgementByVendor } from '../../Services/Acknowledgement/acknowledgement.service';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';

const NewAcknowledgement = ({ handleViewPO, handleAcknowledgement }) => {
    const [POs, setPOs] = useState([]);
    const role = sessionStorage.getItem('role');

    const fetchPO = async () => {
        try {
            if (role === 'ADMIN') {
                const response = await getAcknowledgements();
                console.log(response, 'qorew');
                setPOs(response);
            } else {
                const vendorId = sessionStorage.getItem('userId')
                const response = await getAcknowledgementByVendor(vendorId);
                console.log(response, 'qorew');
                setPOs(response);
            }

        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    }

    useEffect(() => {
        fetchPO()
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
                                onClick={() => handleAcknowledgement(params.row)}
                            >
                                <VisibilityIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>
            ),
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
                                onClick={() => handleAcknowledgement(params.row)}
                            >
                                <VisibilityIcon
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
                        All PO's Acknowledgement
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

export default NewAcknowledgement;
