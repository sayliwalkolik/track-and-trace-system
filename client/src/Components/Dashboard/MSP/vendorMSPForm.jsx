import React, { useEffect, useState } from 'react';
import {
    Alert,
    Box,
    Button,
    Divider,
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField,
    Typography
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { details } from '../prepareRFQ/config';
import { addNewMSP, getMSPByVendor, getMSPs } from '../../../Services/MSP/msp.service';
import logger from 'react-logger';

const processOptions = ['Procurement', 'Manufacturing', 'Inspection', 'Dispatch', 'FAT'];

const VendorMSPForm = ({ PO }) => {
    const vendorId = sessionStorage.getItem('userId');
    const [newMsp, setNewMsp] = useState(null);
    const formatDate = (date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0'); // Month is 0-based
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const [milestones, setMilestones] = useState([
        {
            po_id: PO?.po_id,
            po_no: PO?.po_no,
            task_name: '',
            start_date: new Date(),
            end_date: new Date(),
            status: '',
            vendor_id: vendorId,
            duration_days: '',
            tag_no: '',         // <-- new
            process: ''         // <-- new
        }
    ]);
    const [file, setFile] = useState(null);
    const [isSaved, setIsSaved] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });

    const fetchPO = async () => {
        try {
            // const vendorId = sessionStorage.getItem('userId')
            const response = await getMSPByVendor(vendorId);
            console.log(response, 'qorew');
            setNewMsp(response);
        } catch (error) {
            logger.error("Error fetching RFQs:", error);
        }
    }

    // const handleChange = (index, field, value) => {
    //     const updated = [...milestones];

    //     if (field === 'startDate' || field === 'estimatedDate') {
    //         updated[index][field] = formatDate(value);
    //         const start = new Date(updated[index].startDate);
    //         const end = new Date(updated[index].estimatedDate);
    //         const diffTime = Math.abs(end - start);
    //         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    //         updated[index].duration = diffDays;
    //     } else {
    //         updated[index][field] = value;
    //     }

    //     setMilestones(updated);
    // };

    const handleChange = (index, field, value) => {
        const updated = [...milestones];

        if (field === 'start_date' || field === 'end_date') {
            console.log(field, formatDate(value));

            updated[index][field] = formatDate(value); // keep raw Date object for accuracy

            const start = new Date(updated[index].start_date);
            const end = new Date(updated[index].end_date);

            if (!isNaN(start) && !isNaN(end)) {
                const diffTime = end - start;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                updated[index].duration_days = diffDays;
            } else {
                updated[index].duration_days = null;
            }
        } else {
            updated[index][field] = value;
        }

        setMilestones(updated);
    };

    const handleAdd = () => {
        setMilestones([
            ...milestones,
            {
                po_id: PO.po_id,
                po_no: PO.po_no,
                task_name: '',
                start_date: new Date(),
                end_date: new Date(),
                status: '',
                vendor_id: vendorId,
                duration_days: null,
                tag_no: '',         // <-- new
                process: ''         // <-- new
            }
        ]);
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleRemove = (index) => {
        const updated = [...milestones];
        updated.splice(index, 1);
        setMilestones(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await addNewMSP(milestones);
            console.log(response, 'mspresp');

            if (response && response.message) {
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: "New MSP Added Successfully",
                    severity: "success",
                });
            } else {
                setIsSaved(true);
                setSnackbar({
                    open: true,
                    message: response?.message || "Failed to add new MSP",
                    severity: "error",
                });
            }
        } catch (error) {
            console.error("Error saving PO:", error);
            setSnackbar({
                open: true,
                message: "An unexpected error occurred",
                severity: "error",
            });
        }
    };

    // const handleExcelUpload = (e) => {
    //     const file = e.target.files[0];
    //     if (!file) return;

    //     const reader = new FileReader();

    //     reader.onload = (event) => {
    //         const base64Result = reader.result; // this will be a string when using readAsDataURL
    //         const base64String = base64Result; // already in full base64 format with MIME
    //         const fileInfo = {
    //             filename: file.name,
    //             filetype: file.type,
    //             base64String,
    //         };

    //         console.log(fileInfo, 'info');
    //         setFile(fileInfo);

    //         // Use another FileReader to read Excel binary
    //         const binaryReader = new FileReader();
    //         binaryReader.onload = (binaryEvent) => {
    //             const data = new Uint8Array(binaryEvent.target.result);
    //             const workbook = XLSX.read(data, { type: 'array' });
    //             const sheetName = workbook.SheetNames[0];
    //             const worksheet = workbook.Sheets[sheetName];
    //             const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

    //             const parseExcelDate = (value) => {
    //                 if (typeof value === 'number') {
    //                     return new Date(Date.UTC(1900, 0, value - 1));
    //                 } else if (typeof value === 'string' && !isNaN(Date.parse(value))) {
    //                     return new Date(value);
    //                 } else {
    //                     return null;
    //                 }
    //             };

    //             const parsedMilestones = jsonData.map((row) => {
    //                 const keys = Object.keys(row).reduce((acc, key) => {
    //                     acc[key.toLowerCase().trim()] = key;
    //                     return acc;
    //                 }, {});

    //                 return {
    //                     stage: row[keys['stage']] || '',
    //                     startDate: parseExcelDate(row[keys['start date']]),
    //                     estimatedDate: parseExcelDate(
    //                         row[keys['estimated completion']] || row[keys['end date']]
    //                     ),
    //                     notes: row[keys['notes']] || '',
    //                 };
    //             });

    //             console.log(parsedMilestones);
    //             // setMilestones((prev) => [...prev, ...parsedMilestones]);
    //         };

    //         // Trigger second reader for binary content
    //         binaryReader.readAsArrayBuffer(file);
    //     };

    //     // Read as base64
    //     reader.readAsDataURL(file);
    // };

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <Box sx={{ ...styles.thinBorder, p: 3, maxWidth: 1300, mx: 'auto', borderRadius: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight='bold'>
                Project Schedule
            </Typography>
            <Divider />
            <Box sx={{ textAlign: 'left', padding: 3 }}>
                <Typography>PO No : {PO?.po_no}</Typography>
                <Typography>Project : {PO?.project_name}</Typography>
                <Typography>Client Name: {details.CONTACT_NAME}</Typography>
                <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
                <Typography>Client Contact : {details.PHONE}</Typography>
            </Box>
            <Divider />
            <Box sx={{ mt: 2, padding: 3 }}>
                <form onSubmit={handleSubmit}>
                    {milestones.map((milestone, index) => (
                        <Grid
                            container
                            spacing={2}
                            key={index}
                            alignItems="center"
                            sx={{ mb: 2, display: 'flex', }}
                        >
                            <Grid item xs={12} sm={2}>
                                <FormControl fullWidth>
                                    <InputLabel>Tag No</InputLabel>
                                    <Select
                                        value={milestone.tag_no}
                                        onChange={(e) => handleChange(index, 'tag_no', e.target.value)}
                                        label="Tag No"
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "10px",
                                            },
                                        }}
                                    >
                                        {PO?.materialInfo?.map((material, i) => (
                                            <MenuItem key={i} value={material?.productId}>
                                                {material?.productName}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={2}>
                                <FormControl fullWidth>
                                    <InputLabel>Process</InputLabel>
                                    <Select
                                        value={milestone.process}
                                        onChange={(e) => handleChange(index, 'process', e.target.value)}
                                        label="Process"
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "10px",
                                            },
                                        }}
                                    >
                                        {processOptions.map((option, i) => (
                                            <MenuItem key={i} value={option}>
                                                {option}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={3}>
                                <TextField
                                    fullWidth
                                    label="Task Name"
                                    value={milestone.task_name}
                                    onChange={(e) => handleChange(index, 'task_name', e.target.value)}
                                    required
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "10px",
                                        },
                                    }}
                                />
                            </Grid>

                            <Grid item xs={12} sm={2.5} sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                },
                            }}    >
                                <DatePicker
                                    selected={milestone.start_date}
                                    onChange={(date) => handleChange(index, 'start_date', date)}
                                    customInput={
                                        <TextField fullWidth label="Start Date" required />
                                    }
                                    dateFormat="dd-MM-yyyy"
                                />
                            </Grid>

                            <Grid item xs={12} sm={2.5} sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                },
                            }}>
                                <DatePicker
                                    selected={milestone.end_date}
                                    onChange={(date) => handleChange(index, 'end_date', date)}
                                    customInput={
                                        <TextField fullWidth label="Planned End Date" required />
                                    }
                                    dateFormat="dd-MM-yyyy"
                                />
                            </Grid>

                            <Grid item xs={12} sm={3}>
                                <FormControl fullWidth>
                                    <InputLabel>Status</InputLabel>
                                    <Select
                                        value={milestone.status}
                                        onChange={(e) => handleChange(index, 'status', e.target.value)}
                                        label="Status"
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "10px",
                                            },
                                        }}
                                    >
                                        <MenuItem value="Not Started">Not Started</MenuItem>
                                        <MenuItem value="In Progress">In Progress</MenuItem>
                                        <MenuItem value="Completed">Completed</MenuItem>
                                        <MenuItem value="On Hold">On Hold</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={1}>
                                <IconButton
                                    onClick={() => handleRemove(index)}
                                    disabled={milestones.length === 1}
                                >
                                    <Delete />
                                </IconButton>
                            </Grid>
                        </Grid>
                    ))}
                    <Divider sx={{ marginTop: 5 }} />
                    <Box sx={{ mt: 2 }}>
                        <Button
                            startIcon={<Add />}
                            onClick={handleAdd}
                            variant="outlined"
                            sx={{ mt: 1, mr: 2 }}
                        >
                            Add Milestone
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            sx={{ mt: 1 }}
                        >
                            Submit
                        </Button>
                    </Box>
                </form>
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
        </Box>
    );
};

export default VendorMSPForm;
