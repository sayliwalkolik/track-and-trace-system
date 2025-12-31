import React from "react";
import * as XLSX from "xlsx";
import { Box, Button, Divider, IconButton, Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import FileDownloadIcon from '@mui/icons-material/FileDownload';

export default function LogsView({ logs = [] }) {
    const REMOVE_FIELDS = [
        "msp_id",
        "po_id",
        "completion_percent",
        "actual_end_date",
        "vendor_id",
        "material_id",
        "log_id",
    ];

    // Filter logs & add unique id for DataGrid
    const filteredLogs = logs?.map((log, index) => {
        const cleanLog = { id: index + 1, ...log }; // id is required by DataGrid
        REMOVE_FIELDS.forEach((field) => delete cleanLog[field]);
        return cleanLog;
    });

    const columns = [
        {
            field: "po_no",
            headerName: "PO No",
            // flex: 1,
            width : 130,
            editable: false,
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
            field: "product_name",
            headerName: "Product",
            flex: 1,
            editable: false,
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
            field: "process",
            headerName: "Process",
            // flex: 1,
             width : 120,
            editable: false,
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
            field: "task_name",
            headerName: "Task Name",
            // flex: 1,
             width : 220,
            editable: false,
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
            field: "start_date",
            headerName: "Start Date",
            flex: 1,
            editable: false,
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
            field: "end_date",
            headerName: "End Date",
            flex: 1,
            editable: false,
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
            field: "changed_end_date",
            headerName: "Conclude Date",
            flex: 1,
            editable: false,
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
            field: "changed_status",
            headerName: "Status",
            // flex: 1,
             width : 100,
            editable: false,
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
            field: "changed_completion_percent",
            headerName: "%",
            // flex: 1,
             width : 80,
            editable: false,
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
            field: "duration_days",
            headerName: "Duration",
            // flex: 1,
             width : 80,
            editable: false,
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
            field: "changed_delay_duration",
            headerName: "Delay",
            // flex: 1,
             width : 80,
            editable: false,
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
            field: "updation_date",
            headerName: "Updated At",
            // flex: 1,
             width : 160,
            editable: false,
            headerAlign: "center",
            headerClassName: "customHeader",
            cellClassName: "centeredCell",
            renderCell: (params) => (
                <Typography textAlign="center" margin="auto">
                    {params.value}
                </Typography>
            ),
        },
    ]

    const handleDownloadLogsExcel = () => {
        if (!filteredLogs.length) {
            console.warn("No logs to export");
            return;
        }

        const poNumber = filteredLogs[0]?.po_no || "PO";

        // Remove DataGrid id column from export
        const exportData = filteredLogs.map(({ id, ...rest }) => rest);

        // Create worksheet & workbook
        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Logs");

        // Trigger file download
        XLSX.writeFile(
            workbook,
            `Logs_${poNumber}_${new Date().toISOString().slice(0, 10)}.xlsx`
        );
    };

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <div>
            <Box
                sx={{
                    width: "90%",
                    margin: "auto",
                    marginTop: "20px",
                }}
            >
                <Paper
                    sx={{
                        minHeight: "100%",
                        height: "100%",
                        width: "100%",
                        borderRadius: "1rem",
                        // overflow: "hidden",
                        border: styles.thinBorder,
                    }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',mt : 2 }}>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: "bold", marginLeft: 5, alignItems: 'center' }}
                        >
                            All Logs
                        </Typography>
                        <IconButton sx={{ marginRight: 3 ,}} onClick={handleDownloadLogsExcel}>
                            <FileDownloadIcon />
                        </IconButton>
                    </Box>
                    <Divider sx={{ marginTop: "20px" }} />
                    <DataGrid
                        rows={logs?.length ? logs : []}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 10,
                                },
                            },
                        }}
                        getRowId={(row) => row?.log_id}
                        pageSizeOptions={[10]}
                        disableRowSelectionOnClick
                        loading={logs?.length === 0}
                        sx={{
                            marginTop: "auto",
                            padding: "10px",
                            gap: "20px",
                            overflow: "auto",
                            border: "none",
                        }}
                    />
                </Paper>
            </Box>
        </div>
    );
}
