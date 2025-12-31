// import React, { useState, useEffect } from "react";
// import {
//     Box,
//     Card,
//     CardContent,
//     Typography,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper,
//     Divider,
//     CircularProgress,
//     MenuItem,
//     Select,
//     FormControl,
//     InputLabel,
// } from "@mui/material";
// import { getRFQs, getRFQStatus } from "../../Services/RFQ/rfq.service";
// import { getQuotations, getQuotationsByRFQ, getQuoteStatus } from "../../Services/Quotation/quotation.service";
// import { getPOByRFQ, getPOInspectionStatus, getPOShipStatus, getPOStatus } from "../../Services/PurchaseOrder/po.service";
// import { getShippingByRFQId } from "../../Services/Shipping/shipping.service";

// const fetchRFQWithDetails = async (rfq, quotation, po, shipment, inspection) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const data = {
//                 rfq: rfq,
//                 quotations: quotation,
//                 pos: po,
//                 inspections: inspection,
//                 shipments: shipment,
//             };
//             resolve(data);
//         }, 1000);
//     });
// };

// const ReportDashboard = () => {
//     const [rfqList, setRfqList] = useState([]);
//     const [selectedRFQ, setSelectedRFQ] = useState("");
//     const [report, setReport] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [quotations, setQuotations] = useState([]);
//     const [po, setPO] = useState([]);
//     const [shipments, setShipments] = useState([]);
//     const [inspections, setInspections] = useState([]);
//      const [partialRFQStrike, setPartialRFQStrike] = useState([]);

//     const fetchAllRFQ = async () => {
//         try {
//             const response = await getRFQs();
//             const filteredData = Array.from(
//                 new Map(response.map((resp) => [resp.rfq_id, resp])).values()
//             );
//             const result = await validateRFQAvailable(filteredData);
//             console.log(partialRFQStrike,'par');
//              const rfqs = result?.map((rfq) => {
//                 console.log(partialRFQStrike.includes(rfq.rfq_id),'rfqid',rfq.rfq_no);

//                 return {
//                     rfq_id : rfq.rfq_id,
//                     rfq_no : rfq.rfq_no,
//                     project_name : rfq.project_name,
//                     status : partialRFQStrike.includes(rfq.rfq_id) ? 'COMPLETED' : rfq.hasQuotation ? 'PARTIAL' : 'NEW'
//                 }
//             })
//             setRfqList(rfqs);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     const fetchQuotesByRFQ = async (rfqId) => {
//         try {
//             const response = await getQuotationsByRFQ(rfqId);
//             const result = await validateQuoteAvailable(response);
//             const quotes = result?.map((rfq) => {
//                 return {
//                     quotation_no : rfq.quotation_no,
//                     vendor_name : rfq.vendor_firm,
//                     total_amount : rfq.total_estimate,
//                     status : rfq.hasPO ? 'CONVERTED' : 'NEW'
//                 }
//             })
//             setQuotations(quotes);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     const fetchPOByRFQ = async (rfqId) => {
//         try {
//             const response = await getPOByRFQ(rfqId);
//             const result = await validatePOAvailable(response);
//              const pos = result?.map((rfq) => {
//                 return {
//                     po_no : rfq.po_no,
//                     vendor_name : rfq.vendor_firm,
//                     total_amount : rfq.total_estimate,
//                     status : rfq.hasAck ? 'ACKNOWLEGED' : 'SENT'
//                 }
//             })
//             setPO(pos)
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     const fetchShippingByRFQ = async (rfqId) => {
//         try {
//             const response = await getShippingByRFQId(rfqId);
//              const ships = response?.map((rfq) => {
//                 return {
//                     shipment_date : rfq.shipping_date,
//                     shipping_no : rfq.shipping_no,
//                     shipping_partner : rfq.shipping_partner,
//                 }
//             })
//             setShipments(ships);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     const handleRFQChange = async (e) => {
//         try {
//             const rfq = e.target.value;
//             setSelectedRFQ(rfq);
//             await fetchQuotesByRFQ(rfq.rfq_id);
//             await fetchPOByRFQ(rfq.rfq_id);
//             await fetchShippingByRFQ(rfq.rfq_id);
//             setLoading(true);
//             const data = await fetchRFQWithDetails(selectedRFQ, quotations, po, shipments, inspections);
//             console.log(data, 'data');
//             setReport(data);
//             setLoading(false);
//         } catch (error) {
//             console.error(error);
//         }
//     }

//     const validateQuoteAvailable = async (quotes) => {
//         try {
//             const vendorId = sessionStorage.getItem("userId");
//             const role = sessionStorage.getItem("role");
//             const response = await getQuoteStatus(vendorId, role);

//             const quoteIdsWithPO = [];

//             const result = quotes?.map((quote) => {
//                 const matched = response.find((resp) => resp.quotation_id === quote.quotation_id);
//                 const hasPO = matched ? Boolean(matched.po_id) : false;

//                 if (hasPO) {
//                     quoteIdsWithPO.push(quote.quotation_id);
//                 }

//                 return {
//                     ...quote,
//                     hasPO,
//                 };
//             });

//             // if (quoteIdsWithPO?.length > 0) {
//             //     setQuoteStatus((prev) => [
//             //         ...new Set([...prev, ...quoteIdsWithPO]),
//             //     ]);
//             // }

//             return result;
//         } catch (error) {
//             console.error(error);
//             return [];
//         }
//     };

//     const validateRFQAvailable = async (rfqs) => {
//         try {
//             const vendorId = sessionStorage.getItem("userId");
//             const role = sessionStorage.getItem("role");
//             const response = await getRFQStatus(vendorId, role);

//             const rfqIdsWithQuotation = [];

//             const result = rfqs?.map((rfq) => {
//                 const matched = response.find((resp) => resp.rfq_id === rfq.rfq_id);
//                 const hasQuotation = matched ? Boolean(matched.quotation_id) : false;

//                 if (hasQuotation) {
//                     rfqIdsWithQuotation.push(rfq.rfq_id);
//                 }

//                 return {
//                     ...rfq,
//                     hasQuotation,
//                 };
//             });

//             if (rfqIdsWithQuotation.length > 0) {
//                 setPartialRFQStrike((prev) => [
//                     ...new Set([...prev, ...rfqIdsWithQuotation]),
//                 ]);
//             }

//             return result;
//         } catch (error) {
//             console.error(error);
//             return [];
//         }
//     };

//     const validatePOAvailable = async (quotes) => {
//         try {
//             const vendorId = sessionStorage.getItem("userId");
//             const role = sessionStorage.getItem("role");
//             const response = await getPOStatus(vendorId, role);
//             const shipRes = await getPOShipStatus(vendorId, role);
//             const insRes = await getPOInspectionStatus(vendorId, role);

//             const result = quotes?.map((quote) => {
//                 const matched = response?.find((resp) => resp.po_id === quote.po_id);
//                 const shipMatched = shipRes?.find((resp) => resp.po_id === quote.po_id);
//                 const insMatched = insRes?.find((resp) => resp.po_id === quote.po_id);

//                 const hasAck = matched ? Boolean(matched.acknowledgement_id) : false;
//                 const hasShip = shipMatched ? Boolean(shipMatched.shipping_id) : false;
//                 const hasIns = insMatched ? Boolean(insMatched.docs_id) : false;

//                 return {
//                     ...quote,
//                     hasAck,
//                     hasShip,
//                     hasIns,
//                 };
//             });

//             return result;
//         } catch (error) {
//             console.error(error);
//             return [];
//         }
//     };

//     useEffect(() => {
//         fetchAllRFQ();
//     }, []);

//     // useEffect(() => {
//     //     if (selectedRFQ && quotations?.length) {
//     //         const loadReport = async () => {
//     //             setLoading(true);
//     //             const data = await fetchRFQWithDetails(selectedRFQ, quotations, po, shipments, inspections);
//     //             console.log(data, 'data');
//     //             setReport(data);
//     //             setLoading(false);
//     //         }; 
//     //         loadReport();
//     //     }
//     // }, [selectedRFQ]);

//     // const renderTable = (title, rows) => {
//     //     if (!rows || rows.length === 0) return null;

//     //     return (
//     //         <Box sx={{ mt: 3 }}>
//     //             <Typography variant="h6" gutterBottom>
//     //                 {title}
//     //             </Typography>
//     //             <TableContainer component={Paper}>
//     //                 <Table>
//     //                     <TableHead>
//     //                         <TableRow>
//     //                             {Object.keys(rows[0]).map((col) => (
//     //                                 <TableCell key={col} sx={{ fontWeight: "bold" }}>
//     //                                     {col.toUpperCase()}
//     //                                 </TableCell>
//     //                             ))}
//     //                         </TableRow>
//     //                     </TableHead>
//     //                     <TableBody>
//     //                         {rows?.map((row, idx) => (
//     //                             <TableRow key={idx}>
//     //                                 {Object.values(row).map((val, i) => (
//     //                                     <TableCell key={i}>{val}</TableCell>
//     //                                 ))}
//     //                             </TableRow>
//     //                         ))}
//     //                     </TableBody>
//     //                 </Table>
//     //             </TableContainer>
//     //         </Box>
//     //     );
//     // };

//     const renderTable = (title, rows) => {
//         if (!rows || rows.length === 0) return null;
//         console.log(title,rows);

//         return (
//             <Box sx={{ mt: 2 }}>
//                 <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
//                     {title}
//                 </Typography>
//                 <TableContainer component={Paper}>
//                     <Table size="small">
//                         <TableHead>
//                             <TableRow>
//                                 {Object?.keys(rows[0]).map((col) => (
//                                     <TableCell key={col} sx={{ fontWeight: "bold" }}>
//                                         {col.toUpperCase()}
//                                     </TableCell>
//                                 ))}
//                             </TableRow>
//                         </TableHead>
//                         <TableBody>
//                             {rows?.map((row, idx) => (
//                                 <TableRow key={idx}>
//                                     {Object.values(row).map((val, i) => (
//                                         <TableCell key={i}>
//                                             {Array.isArray(val)
//                                                 ? // Show array items as list
//                                                 val.map((item, j) =>
//                                                     typeof item === "object" ? (
//                                                         <div key={j}>
//                                                             {Object.entries(item).map(([k, v]) => (
//                                                                 <div key={k}>
//                                                                     <b>{k}:</b> {String(v)}
//                                                                 </div>
//                                                             ))}
//                                                             <hr />
//                                                         </div>
//                                                     ) : (
//                                                         <div key={j}>{String(item)}</div>
//                                                     )
//                                                 )
//                                                 : typeof val === "object" && val !== null
//                                                     ? // Show object key/values
//                                                     Object.entries(val).map(([k, v]) => (
//                                                         <div key={k}>
//                                                             <b>{k}:</b> {String(v)}
//                                                         </div>
//                                                     ))
//                                                     : String(val)}
//                                         </TableCell>
//                                     ))}
//                                 </TableRow>
//                             ))}
//                         </TableBody>
//                     </Table>
//                 </TableContainer>
//             </Box>
//         );
//     };


//     return (
//         <Card sx={{ p: 2, m: 2 }}>
//             <CardContent>
//                 <Typography variant="h5" gutterBottom>
//                     RFQ Lifecycle Report
//                 </Typography>
//                 <Divider sx={{ mb: 2 }} />

//                 {/* RFQ Selector */}
//                 <FormControl fullWidth sx={{ mb: 3 }}>
//                     <InputLabel>Select RFQ</InputLabel>
//                     <Select
//                         value={selectedRFQ}
//                         onChange={handleRFQChange}
//                         label="Select RFQ"
//                     >
//                         {rfqList.map((rfq) => (
//                             <MenuItem key={rfq.rfq_id} value={rfq}>
//                                 {rfq.rfq_no}
//                             </MenuItem>
//                         ))}
//                     </Select>
//                 </FormControl>

//                 {loading ? (
//                     <Box display="flex" justifyContent="center" alignItems="center" height={200}>
//                         <CircularProgress />
//                     </Box>
//                 ) : (
//                     report && (
//                         <>
//                             <Box sx={{ mb: 3 }}>
//                                 <Typography variant="h6" gutterBottom>
//                                     RFQ Details
//                                 </Typography>
//                                 <Paper sx={{ p: 2 }}>
//                                     {Object.entries(report?.rfq)?.map(([key, value]) => (
//                                         <Typography key={key}>
//                                             <strong>{key.toUpperCase()}:</strong> {value}
//                                         </Typography>
//                                     ))}
//                                 </Paper>
//                             </Box>

//                             {/* All related tables */}
//                             {renderTable("All Quotations", report.quotations)}
//                             {renderTable("All Purchase Orders", report.pos)}
//                             {renderTable("All Inspections", report.inspections)}
//                             {renderTable("All Shipments", report.shipments)}
//                         </>
//                     )
//                 )}
//             </CardContent>
//         </Card>
//     );
// };

// export default ReportDashboard;


import React, { useState, useEffect } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Divider,
    CircularProgress,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Grid,
    Chip,
} from "@mui/material";
import {
    getRFQInsights,
    getRFQs,
    getRFQStatus,
} from "../../Services/RFQ/rfq.service";
import {
    getQuotationsByRFQ,
    getQuoteStatus,
} from "../../Services/Quotation/quotation.service";
import {
    getPOByRFQ,
    getPOInspectionStatus,
    getPOShipStatus,
    getPOStatus,
} from "../../Services/PurchaseOrder/po.service";
import { getShippingByRFQId } from "../../Services/Shipping/shipping.service";

const fetchRFQWithDetails = async (rfq, quotation, po, shipment, inspection) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                rfq,
                quotations: quotation,
                pos: po,
                inspections: inspection,
                shipments: shipment,
            });
        }, 800);
    });
};

const StatusChip = ({ status }) => {
    let color = "default";
    if (status === "NEW") color = "info";
    else if (status === "PARTIAL") color = "info";
    else if (status === "COMPLETED" || status === "CONVERTED") color = "success";
    else if (status === "SENT") color = "primary";
    else if (status === "ACKNOWLEGED") color = "info";

    return <Chip label={status} color={color} size="small" />;
};

const ReportDashboard = () => {
    const [rfqList, setRfqList] = useState([]);
    const [selectedRFQ, setSelectedRFQ] = useState("");
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [quotations, setQuotations] = useState([]);
    const [po, setPO] = useState([]);
    const [shipments, setShipments] = useState([]);
    const [inspections, setInspections] = useState([]);
    const [partialRFQStrike, setPartialRFQStrike] = useState([]);
    const [rfqsToStrike, setRfqsToStrike] = useState([]);

    const fetchAllRFQ = async () => {
        try {
            const response = await getRFQs();
            const filteredData = Array.from(
                new Map(response.map((resp) => [resp.rfq_id, resp])).values()
            );
            const result = await loadStrikableRFQs(filteredData);
            await validateRFQAvailable(filteredData);
            const rfqs = result?.map((rfq) => {
                const validTillDate = new Date(rfq?.validtill);
                const now = new Date();

                let status = "NEW";
                if (rfqsToStrike.includes(rfq.rfq_id)) {
                    status = "COMPLETED";
                } else if (partialRFQStrike.includes(rfq.rfq_id)) {
                    status = "PARTIAL";
                } else if (validTillDate <= now) {
                    status = "EXPIRED";
                }

                return {
                    rfq_id: rfq.rfq_id,
                    rfq_no: rfq.rfq_no,
                    project_name: rfq.project_name,
                    status,validtill : rfq.validtill
                };
            });

            setRfqList(rfqs);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchQuotesByRFQ = async (rfqId) => {
        try {
            const response = await getQuotationsByRFQ(rfqId);
            const result = await validateQuoteAvailable(response);
            const quotes = result?.map((quote) => {
                
                let status = 'NEW';
                if (quote?.hasPO) {
                    status = 'CONVERTED'
                }

                return {
                     quotation_no: quote.quotation_no,
                    vendor_name: quote.vendor_firm,
                    total_amount: quote.total_estimate,
                    status: status
                }
            })
            setQuotations(quotes)
        } catch (error) {
            console.error(error);
        }
    };

    const fetchPOByRFQ = async (rfqId) => {
        try {
            const response = await getPOByRFQ(rfqId);
            const result = await validatePOAvailable(response);
            setPO(
                result?.map((p) => ({
                    po_no: p.po_no,
                    vendor_name: p.vendor_firm,
                    total_amount: p.total_estimate,
                    status: p.hasAck ? "ACKNOWLEGED" : "SENT",
                }))
            );
        } catch (error) {
            console.error(error);
        }
    };

    const fetchShippingByRFQ = async (rfqId) => {
        try {
            const response = await getShippingByRFQId(rfqId);
            setShipments(
                response?.map((s) => ({
                    shipment_date: s.shipping_date,
                    shipping_no: s.shipping_no,
                    shipping_partner: s.shipping_partner,
                }))
            );
        } catch (error) {
            console.error(error);
        }
    };

    const handleRFQChange = async (e) => {
        try {
            const rfq = e.target.value;
            setSelectedRFQ(rfq);
            setLoading(true);
            await fetchQuotesByRFQ(rfq.rfq_id);
            await fetchPOByRFQ(rfq.rfq_id);
            await fetchShippingByRFQ(rfq.rfq_id);

            const data = await fetchRFQWithDetails(
                rfq,
                quotations,
                po,
                shipments,
                inspections
            );
            setReport(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const validateQuoteAvailable = async (quotes) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getQuoteStatus(vendorId, role);

            return quotes?.map((q) => {
                const matched = response.find((r) => r.quotation_id === q.quotation_id);
                return { ...q, hasPO: matched ? Boolean(matched.po_id) : false };
            });
        } catch (error) {
            console.error(error);
            return [];
        }
    };

    const validateRFQAvailable = async (rfqs) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getRFQStatus(vendorId, role);

            const rfqIdsWithQuotation = [];

            const result = rfqs?.map((rfq) => {
                const matched = response.find((r) => r.rfq_id === rfq.rfq_id);
                const hasQuotation = matched ? Boolean(matched.quotation_id) : false;
                if (hasQuotation) rfqIdsWithQuotation.push(rfq.rfq_id);
                return { ...rfq, hasQuotation };
            });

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

    const validatePOAvailable = async (quotes) => {
        try {
            const vendorId = sessionStorage.getItem("userId");
            const role = sessionStorage.getItem("role");
            const response = await getPOStatus(vendorId, role);
            const shipRes = await getPOShipStatus(vendorId, role);
            const insRes = await getPOInspectionStatus(vendorId, role);

            return quotes?.map((q) => {
                const matched = response?.find((r) => r.po_id === q.po_id);
                const shipMatched = shipRes?.find((r) => r.po_id === q.po_id);
                const insMatched = insRes?.find((r) => r.po_id === q.po_id);

                return {
                    ...q,
                    hasAck: matched ? Boolean(matched.acknowledgement_id) : false,
                    hasShip: shipMatched ? Boolean(shipMatched.shipping_id) : false,
                    hasIns: insMatched ? Boolean(insMatched.docs_id) : false,
                };
            });
        } catch (error) {
            console.error(error);
            return [];
        }
    };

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

    useEffect(() => {
        fetchAllRFQ();
    }, []);

    const renderTable = (title, rows) => {
        if (!rows || rows.length === 0) return null;

        return (
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        {title}
                    </Typography>
                    <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    {Object.keys(rows[0]).map((col) => (
                                        <TableCell key={col} sx={{ fontWeight: "bold" }}>
                                            {col.toUpperCase()}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((row, idx) => (
                                    <TableRow key={idx} hover>
                                        {Object.entries(row).map(([key, val], i) => (
                                            <TableCell key={i}>
                                                {key === "status" ? (
                                                    <StatusChip status={val} />
                                                ) : (
                                                    String(val)
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        );
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
                RFQ Lifecycle Report
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* RFQ Selector */}
            <FormControl fullWidth sx={{ mb: 4 }}>
                <InputLabel>Select RFQ</InputLabel>
                <Select value={selectedRFQ} onChange={handleRFQChange} label="Select RFQ">
                    {rfqList.map((rfq) => (
                        <MenuItem key={rfq.rfq_id} value={rfq}>
                            {rfq.rfq_no} — {rfq.project_name}
                            <Box sx={{ ml: 1 }}>
                                <StatusChip status={rfq.status} />
                            </Box>
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" minHeight={250}>
                    <CircularProgress />
                </Box>
            ) : (
                report && (
                    <>
                        {/* RFQ Details */}
                        <Card sx={{ mb: 3 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    RFQ Details
                                </Typography>
                                <Grid container spacing={2}>
                                    {Object.entries(report?.rfq)?.map(([key, value]) => (
                                        <Grid item xs={12} sm={6} md={4} key={key}>
                                            <Typography variant="body2" color="text.secondary">
                                                <strong>{key.toUpperCase()}:</strong> {value}
                                            </Typography>
                                        </Grid>
                                    ))}
                                </Grid>
                            </CardContent>
                        </Card>

                        {/* Related Tables */}
                        {renderTable("All Quotations", report.quotations)}
                        {renderTable("All Purchase Orders", report.pos)}
                        {renderTable("All Inspections", report.inspections)}
                        {renderTable("All Shipments", report.shipments)}
                    </>
                )
            )}
        </Box>
    );
};

export default ReportDashboard;
