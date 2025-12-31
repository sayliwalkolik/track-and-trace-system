import React from "react";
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
import {
  acceptVendor,
  rejectVendor,
  getNewlyRegisteredVendors,
} from "../../Services/Vendor/vendor.service";
import { useEffect, useState } from "react";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import ScrollableBox from "../../Scrollbar/scrollbar";
import "./newRegistered.css";

const NewRegisteredVendors = () => {
  const [vendors, setVendors] = useState([]);

  const fetchVendors = async () => {
    const resp = await getNewlyRegisteredVendors();
    if (resp) {
      setVendors(resp);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [vendors]);

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  const columns = [
    {
      field: "vendor_firm",
      headerName: "Vendor Name",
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
      field: "email",
      headerName: "Email",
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
      field: "phone",
      headerName: "Phone",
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
      field: "city",
      headerName: "City",
      flex: 1,
      sortable: false,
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
      field: "state",
      headerName: "State",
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
      field: "country",
      headerName: "Country",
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
      field: "active_status",
      headerName: "STATUS",
      flex: 1,
      headerAlign: "center",
      cellClassName: "centeredCell",
      headerClassName: "customHeader",
      renderCell: (params) =>
        params.value ? (
          <Chip
            sx={{
              bgcolor:
                params.value === "ACTIVE"
                  ? "#dbf6e5" : params.value === "INACTIVE" ? "rgba(255, 86, 48, 0.16)" : "#cef2f6",
              borderRadius: "6px",
              color: params.value === "ACTIVE" ? "#3ba274" : params.value === "INACTIVE" ? "rgb(183, 29, 24)" : "#5197F6",
              "& .MuiChip-label": {
                fontSize: ".75rem",
                fontWeight: 700,
                px: 1,
                py: 0.25,
              },
              margin: "auto",
            }}
            size="small"
            label={params.value.toUpperCase()}
          />
        ) : null,
    },
    {
      field: "accept",
      headerName: "Accept Vendor",
      sortable: false,
      flex: 1,
      headerAlign: "center",
      cellClassName: "centeredCell",
      headerClassName: "customHeader",
      renderCell: (params) => (
        <Box sx={{ margin: "auto" }}>
          <Box>
            <Tooltip title="Accept" arrow>
              <IconButton
                variant="contained"
                color="default"
                onClick={() => handleAcceptVendor(params.row.vendor_id)}
              >
                <DoneIcon
                  size={16}
                  style={{ color: "#09A603", fontWeight: "bolder" }}
                />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      ),
    },
    {
      field: "reject",
      headerName: "Reject Vendor",
      sortable: false,
      flex: 1,
      headerAlign: "center",
      headerClassName: "customHeader",
      cellClassName: "centeredCell",
      renderCell: (params) => (
        <Box sx={{ margin: "auto" }}>
          <Box>
            <Tooltip title="reject" arrow>
              <IconButton
                variant="contained"
                color="default"
                onClick={() => handleRejectVendor(params.row.vendor_id)}
              >
                <CloseIcon
                  size={16}
                  style={{ color: "#F20505", fontWeight: "bolder" }}
                />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      ),
    },
  ];

  const handleAcceptVendor = async (vendorId) => {
    try {
      const resp = await acceptVendor(vendorId);
      console.log(resp);
      vendors.filter()
    } catch (error) {
      console.log(error);
    }
  };

  const handleRejectVendor = async (vendorId) => {
    try {
      const resp = await rejectVendor(vendorId);
      console.log(resp);
      vendors.filter()
    } catch (error) {
      console.log(error);
    }
  };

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
            New Registrations
          </Typography>
          <Divider sx={{ marginTop: "20px" }} />
          <DataGrid
            rows={vendors}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            getRowId={(row) => row.vendor_id}
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick
            loading={vendors.length === 0}
            sx={{
              marginTop: "auto",
              padding: "10px",
              gap: "20px",
              overflow: "hidden",
              border: "none",
            }}
            components={{
              Scrollbar: ScrollableBox,
            }}
          />
        </Paper>
      </Box>
    </div>
  );
};

export default NewRegisteredVendors;
