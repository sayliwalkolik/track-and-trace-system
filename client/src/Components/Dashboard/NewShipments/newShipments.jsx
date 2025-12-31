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
import './newShipment.css'
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from '@mui/icons-material/Visibility';
import logger from "react-logger";
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CSQIcon } from "../../SVG/ballot-check_9821475.svg";
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import { getPOByVendor, getPOs } from '../../Services/PurchaseOrder/po.service';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import ArticleIcon from '@mui/icons-material/Article';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { getShippingByVendor, getShippings } from '../../Services/Shipping/shipping.service';

const NewShipment = ({ handleShipping }) => {
    const [POs, setPOs] = useState([]);
    const role = sessionStorage.getItem('role');

    const fetchPO = async () => {
        try {
            if (role === 'ADMIN') {
                const response = await getShippings();
                setPOs(response);
            } else {
                const vendorId = sessionStorage.getItem('userId')
                const response = await getShippingByVendor(vendorId);
                console.log(response,'rp');
                
                setPOs(response);
            }

        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    }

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
            field: "shipping_no",
            headerName: "Shipping No",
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
            field: "shipping_date",
            headerName: "Shippping Date",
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
                                onClick={() => handleShipping(params.row)}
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
            field: "shipping_no",
            headerName: "Shipping No",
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
            field: "shipping_date",
            headerName: "Shippping Date",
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
                                onClick={() => handleShipping(params.row)}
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
                        All Shipment's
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
                        getRowId={(row) => row?.shipping_id}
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

export default NewShipment
