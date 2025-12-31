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
import './newRFQs.css'
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getRFQInsights, getRFQs, getRFQsByVendor, getRFQStatus } from '../../Services/RFQ/rfq.service';
import logger from "react-logger";
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import NotInterestedIcon from '@mui/icons-material/NotInterested';

const NewRFQs = ({ handleIndividualRFQ, handleIndividualRFQView }) => {
    const [rfqs, setRFQs] = useState([]);
    const navigate = useNavigate();
    const role = sessionStorage.getItem('role');
    const [rfqsToStrike, setRfqsToStrike] = useState([]);
    const [partialRFQStrike, setPartialRFQStrike] = useState([]);

    //   const loadStrikableRFQs = async (rfqs) => {
    //         try {
    //             const response = await getRFQInsights();
    //             const aggregatedResponse = response?.reduce((acc, item) => {
    //                 const key = `${item.rfq_id}-${item.material_id}`;
    //                 if (!acc[key]) {
    //                     acc[key] = {
    //                         rfq_id: item.rfq_id,
    //                         material_id: item.material_id,
    //                         total_quantity: 0,
    //                     };
    //                 }
    //                 acc[key].total_quantity += item.final_quantity;
    //                 return acc;
    //             }, {});

    //             console.log("Aggregated Response:", Object.values(aggregatedResponse));

    //             rfqs?.forEach((rfq) => {
    //                 rfq?.materialInfo?.forEach((material) => {
    //                     const key = `${rfq.rfq_id}-${material.materialId}`;
    //                     const respItem = aggregatedResponse[key];
    //                     console.log(respItem, 'resp');

    //                     if (respItem) {         
    //                         if (material.quantity === respItem.total_quantity) {
    //                            setRfqsToStrike((prev) => [...new Set([...prev, respItem.rfq_id])]);  
    //                         }
    //                         console.log(
    //                             `RFQ ${rfq.rfq_id}, Material ${material.materialId}: ` +
    //                             `Required = ${material.quantity}, Final = ${respItem.total_quantity}, ` +
    //                             `Match? ${material.quantity === respItem.total_quantity}`
    //                         );
    //                     } else {
    //                         console.log(
    //                             `RFQ ${rfq.rfq_id}, Material ${material.materialId}: No matching response found`
    //                         );
    //                     }
    //                 });
    //             });
    //         } catch (error) {
    //             console.error(error);
    //         }
    //     };

    // const loadStrikableRFQs = async (rfqs) => {
    //     try {
    //         const response = await getRFQInsights();

    //         // Aggregate by rfq_id-material_id
    //         const aggregatedResponse = response?.reduce((acc, item) => {
    //             const key = `${item.rfq_id}-${item.material_id}`;
    //             if (!acc[key]) {
    //                 acc[key] = {
    //                     rfq_id: item.rfq_id,
    //                     material_id: item.material_id,
    //                     total_quantity: 0,
    //                 };
    //             }
    //             acc[key].total_quantity += item.final_quantity;
    //             return acc;
    //         }, {});

    //         console.log("Aggregated Response:", Object.values(aggregatedResponse));

    //         rfqs?.forEach((rfq) => {
    //             let allMatch = true; // ✅ assume all materials match first

    //             rfq?.materialInfo?.forEach((material) => {
    //                 const key = `${rfq.rfq_id}-${material.materialId}`;
    //                 const respItem = aggregatedResponse[key];

    //                 if (respItem) {
    //                     const isMatch = material.quantity === respItem.total_quantity;
    //                     console.log(
    //                         `RFQ ${rfq.rfq_id}, Material ${material.materialId}: ` +
    //                         `Required = ${material.quantity}, Final = ${respItem.total_quantity}, Match? ${isMatch}`
    //                     );

    //                     isMatch && setMaterialToStrike((prev) => [...new Set([...prev, respItem])])

    //                     if (!isMatch) {
    //                         allMatch = false; // ❌ one mismatch → whole RFQ not strikable
    //                     }
    //                 } else {
    //                     console.log(
    //                         `RFQ ${rfq.rfq_id}, Material ${material.materialId}: No matching response found`
    //                     );
    //                     allMatch = false; // ❌ missing response → not strikable
    //                 }
    //             });

    //             // ✅ After checking all materials, only then add to strike
    //             if (allMatch) {
    //                 setRfqsToStrike((prev) => [...new Set([...prev, rfq.rfq_id])]);
    //             }
    //         });
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    // const loadStrikableRFQs = async (rfqs) => {
    //     try {
    //         const response = await getRFQInsights();

    //         // Aggregate by rfq_id-material_id
    //         const aggregatedResponse = response?.reduce((acc, item) => {
    //             const key = `${item.rfq_id}-${item.material_id}`;
    //             if (!acc[key]) {
    //                 acc[key] = {
    //                     rfq_id: item.rfq_id,
    //                     material_id: item.material_id,
    //                     total_quantity: 0,
    //                 };
    //             }
    //             acc[key].total_quantity += item.final_quantity;
    //             return acc;
    //         }, {});

    //         console.log("Aggregated Response:", Object.values(aggregatedResponse));

    //         const updatedRFQs = rfqs?.map((rfq) => {
    //             let allMatch = true;


    //             rfq.materialInfo = rfq.materialInfo.map((material) => {
    //                 const key = `${rfq.rfq_id}-${material.materialId}`;
    //                 const respItem = aggregatedResponse[key];
    //                  let remainingQty = material.quantity; 

    //                 let isMatch = false;
    //                 if (respItem) {
    //                     isMatch = material.quantity === respItem.total_quantity;
    //                     remainingQty = material.quantity - respItem.total_quantity;

    //                     console.log(
    //                         `RFQ ${rfq.rfq_id}, Material ${material.materialId}: ` +
    //                         `Required = ${material.quantity}, Final = ${respItem.total_quantity}, Match? ${isMatch}`
    //                     );
    //                 } else {
    //                     console.log(
    //                         `RFQ ${rfq.rfq_id}, Material ${material.materialId}: No matching response found`
    //                     );
    //                 }

    //                 if (!isMatch) {
    //                     allMatch = false;
    //                 }

    //                 // ✅ mutate material object with isMatch
    //                 return { ...material, isMatch };
    //             });

    //             return { ...rfq, allMatch }; // also store at RFQ level if needed
    //         });

    //         console.log("Updated RFQs:", updatedRFQs);

    //         // If you need rfqsToStrike where all materials matched
    //         const rfqsToStrike = updatedRFQs
    //             .filter((rfq) => rfq.allMatch)
    //             .map((rfq) => rfq.rfq_id);

    //         setRfqsToStrike(rfqsToStrike);

    //         const partialStrike = updatedRFQs.filter((rfq) => !rfq.allMatch).map((rfq) => rfq.rfq_id);
    //         setPartialRFQStrike(partialStrike);

    //         // If rfqs is state, update it:
    //         // setRfqs(updatedRFQs);

    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    const loadStrikableRFQs = async (rfqs) => {
        try {
            const response = await getRFQInsights();
            const aggregatedResponse = response?.reduce((acc, item) => {
                const key = `${item.rfq_id}-${item.material_id}`;
                if (!acc[key]) {
                    acc[key] = {
                        rfq_id: item.rfq_id,
                        material_id: item.material_id,
                        total_quantity: 0,
                    };
                }
                acc[key].total_quantity += item.final_quantity;
                return acc;
            }, {});

            const updatedRFQs = rfqs?.map((rfq) => {
                let allMatch = true;

                const updatedMaterials = rfq.materialInfo.map((material) => {
                    const key = `${rfq.rfq_id}-${material.materialId}`;
                    const respItem = aggregatedResponse[key];

                    let isMatch = false;
                    let remainingQty = material.quantity;

                    if (respItem) {
                        isMatch = material.quantity === respItem.total_quantity;
                        remainingQty = material.quantity - respItem.total_quantity;

                        // console.log(
                        //     `RFQ ${rfq.rfq_id}, Material ${material.materialId}: ` +
                        //     `Required = ${material.quantity}, Final = ${respItem.total_quantity}, ` +
                        //     `Remaining = ${remainingQty}, Match? ${isMatch}`
                        // );
                    } else {
                        // console.log(
                        //     `RFQ ${rfq.rfq_id}, Material ${material.materialId}: No matching response found`
                        // );
                    }

                    if (!isMatch) {
                        allMatch = false;
                    }

                    return {
                        ...material,
                        isMatch,
                        remainingQty
                    };
                });

                return {
                    ...rfq,
                    materialInfo: updatedMaterials,
                    allMatch
                };
            });

            console.log("Updated RFQs:", updatedRFQs);

            const rfqsToStrike = updatedRFQs
                .filter((rfq) => rfq.allMatch)
                .map((rfq) => rfq.rfq_id);

            setRfqsToStrike(rfqsToStrike);

            // const partialStrike = updatedRFQs
            //     .filter((rfq) =>
            //         !rfq.allMatch &&
            //         rfq.materialInfo.some((m) => m.remainingQty > 0)
            //     )
            //     .map((rfq) => rfq.rfq_id);

            // console.log(partialStrike, 'par');

            // setPartialRFQStrike(partialStrike);
            return updatedRFQs;

        } catch (error) {
            console.error(error);
        }
    };

    const validateQuoteAvailable = async (rfqs) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getRFQStatus(vendorId,role);
  
            const rfqIdsWithQuotation = [];

            const result = rfqs?.map((rfq) => {
                const matched = response.find((resp) => resp.rfq_id === rfq.rfq_id);
                const hasQuotation = matched ? Boolean(matched.quotation_id) : false;

                if (hasQuotation) {
                    rfqIdsWithQuotation.push(rfq.rfq_id);
                }

                return {
                    ...rfq,
                    hasQuotation,
                };
            });

            // ✅ Update state once (instead of inside map loop)
            if (rfqIdsWithQuotation.length > 0) {
                setPartialRFQStrike((prev) => [
                    ...new Set([...prev, ...rfqIdsWithQuotation]),
                ]);
            }

            return result;
        } catch (error) {
            console.error(error);
            return [];
        }
    };

    const fetchRFQs = async () => {
        try {
            if (role === 'ADMIN') {
                const response = await getRFQs();
                const filteredData = Array.from(
                    new Map(response.map((resp) => [resp.rfq_id, resp])).values()
                );
                const result = await loadStrikableRFQs(filteredData);
                await validateQuoteAvailable(filteredData);
                setRFQs(result);
            } else {
                const vendorId = sessionStorage.getItem('userId');
                const response = await getRFQsByVendor(vendorId);
                const result = await validateQuoteAvailable(response);
                console.log(result);
                
                setRFQs(result);
            }
        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    };

    useEffect(() => {
        fetchRFQs()
    }, [])

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    const columns = role !== 'ADMIN' ? [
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
            field: "prepareby",
            headerName: "Prepared By",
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
            field: "date",
            headerName: "Date",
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
            field: "validtill",
            headerName: "Valid Till",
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
        // {
        //     field: "status",
        //     headerName: "Status",
        //     flex: 1,
        //     headerAlign: "center",
        //     cellClassName: "centeredCell",
        //     headerClassName: "customHeader",
        //     renderCell: (params) => {
        //         const currentDate = new Date();
        //         const validTillDate = new Date(params.row.validtill); // Assuming `validTill` is part of the row data
        //         let status = '';

        //         if (validTillDate >= currentDate) {
        //             status = 'NEW'; // New if validTill is in the future
        //         } else {
        //             status = 'EXPIRED'; // Expired if current date exceeds validTill
        //         }

        //         return (
        //             status ? (
        //                 <Chip
        //                     sx={{
        //                         bgcolor: status === "NEW" ? "#dbf6e5" : "rgba(255, 86, 48, 0.16)",
        //                         borderRadius: "6px",
        //                         color: status === "NEW" ? "#3ba274" : "rgb(183, 29, 24)",
        //                         "& .MuiChip-label": {
        //                             fontSize: ".75rem",
        //                             fontWeight: 700,
        //                             px: 1,
        //                             py: 0.25,
        //                         },
        //                         margin: "auto",
        //                     }}
        //                     size="small"
        //                     label={status.toUpperCase()}
        //                 />
        //             ) : null
        //         );
        //     },
        // },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                const currentDate = new Date();
                const validTillDate = new Date(params.row.validtill);
                let status = "";

                if (params.row.hasQuotation) {
                    status = "QUOTED";
                } else if (validTillDate >= currentDate) {
                    status = "NEW";
                } else {
                    status = "EXPIRED";
                }

                let chipStyles = {
                    QUOTED: {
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
            field: "make quote",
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
                const isRunning = params.row.hasQuotation;
                const isNew = !isExpired && !isRunning;

                // Hide actions only if it's expired AND not running
                if (isExpired && !isRunning) return <Box sx={{ margin: "auto" }}>
                    <Tooltip title="expired" arrow>
                        <IconButton
                            variant="contained"
                            color="primary"
                        // onClick={() => handleIndividualRFQ(params.row)}
                        >
                            <NotInterestedIcon
                                size={16}
                                style={{ fontWeight: "bolder" }}
                            />
                        </IconButton>
                    </Tooltip>
                </Box>;

                return (
                    <Box sx={{ margin: "auto" }}>
                        <Tooltip title="quote" arrow>
                            <IconButton
                                variant="contained"
                                color="primary"
                                onClick={() => { isRunning ? handleIndividualRFQView() : handleIndividualRFQ(params.row) }}
                            >
                                {isRunning ? (
                                    <VisibilityIcon style={{ fontWeight: "bold" }} />
                                ) : (
                                    <EditIcon style={{ fontWeight: "bold" }} />
                                )}
                            </IconButton>
                        </Tooltip>
                    </Box>
                );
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
            field: "validtill",
            headerName: "RFQ Validity Date",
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
            field: "status",
            headerName: "Status",
            flex: 1,
            headerAlign: "center",
            cellClassName: "centeredCell",
            headerClassName: "customHeader",
            renderCell: (params) => {
                const currentDate = new Date();
                const validTillDate = new Date(params.row.validtill);
                let status = "NEW";

                if (rfqsToStrike?.includes(params.row.rfq_id)) {
                    status = "COMPLETED";
                } else if (partialRFQStrike.includes(params.row.rfq_id)) {
                    status = "PARTIAL";
                } else if (validTillDate <= currentDate) {
                    status = "EXPIRED";
                }

                let chipStyles = {
                    PARTIAL: {
                        bgcolor: "#fff8e1",
                        color: "#f9a825",
                    },
                    COMPLETED: {
                        bgcolor: "#dbf6e5",
                        color: "#3ba274",
                    },
                    NEW: {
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
                                onClick={() => handleIndividualRFQ(params.row)}
                            >
                                <VisibilityIcon
                                    size={16}
                                    style={{ fontWeight: "bolder" }}
                                />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="reject" arrow>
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
                        New RFQ's
                    </Typography>
                    <Divider sx={{ marginTop: "20px" }} />
                    <DataGrid
                        rows={rfqs?.length ? rfqs : []}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        getRowId={(row) => row?.rfq_id}
                        getRowClassName={(params) =>
                            role === 'ADMIN' && rfqsToStrike?.includes(params.row.rfq_id)
                                ? 'strike-row'
                                : ''
                        }
                        pageSizeOptions={[5]}
                        disableRowSelectionOnClick
                        loading={rfqs?.length === 0}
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

export default NewRFQs
