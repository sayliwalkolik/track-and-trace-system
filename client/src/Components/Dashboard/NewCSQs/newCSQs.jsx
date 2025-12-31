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
import './newCSQs.css'
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getAllCSQs, getQuotations, getQuotationsByVendor } from '../../Services/Quotation/quotation.service';
import logger from "react-logger";
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CSQIcon } from "../../SVG/ballot-check_9821475.svg";

const NewCSQs = ({ handleIndividualCSQ }) => {
    const [quotes, setQuotes] = useState([]);
    const [allQuotes, setAllQuotes] = useState([]);
    const navigate = useNavigate();
    const role = sessionStorage.getItem('role');

    // const fetchQuotes = async () => {
    //     try {
    //         const response = await getAllCSQs();
    //         console.log(response,'resp');

    //         const groupedByRfqId = response.reduce((acc, item) => {
    //             const { rfq_id } = item;
    //             if (!acc[rfq_id]) acc[rfq_id] = [];
    //             acc[rfq_id].push(item);    
    //             return acc;
    //         }, {});
    //         console.log(groupedByRfqId, 'csq');
    //         setQuotes(response);
    //     } catch (error) 
    //         logger.error("Error fetching RFQs:", error);
    //     }
    // }

    const fetchQuotes = async () => {
        try {
            const response = await getAllCSQs();
            setAllQuotes(response);
            const uniqueQuotesMap = new Map();

            response.forEach((item) => {
                if (!uniqueQuotesMap.has(item.rfq_id)) {
                    uniqueQuotesMap.set(item.rfq_id, item);
                }
            });

            const uniqueQuotes = Array.from(uniqueQuotesMap.values());

            console.log(uniqueQuotes, 'unique csq');
            setQuotes(uniqueQuotes);
        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    };

    const handleQuote = (rfq) => {
        try {
            const groupedByRfqId = allQuotes.filter((quote) => 
                quote.rfq_id === rfq
            )
            console.log(groupedByRfqId,'grfq');
            
            handleIndividualCSQ(rfq);
        } catch (error) {
            logger.error("Error fetching Individual CSQs:", error);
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

    const columns = [
        {
            field: "date",
            headerName: "RFQ Date",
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
                        All CSQ's
                    </Typography>
                    <Divider sx={{ marginTop: "20px" }} />
                    <DataGrid
                        rows={quotes?.length ? quotes : []}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        getRowId={(row) => row?.rfq_id}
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

export default NewCSQs;
