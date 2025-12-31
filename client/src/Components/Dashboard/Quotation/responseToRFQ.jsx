import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { details, termsConditions } from "./config";
import Quote from "./quote";
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import currencies from "../../Properties/Currency/currency.json";
import { addNewQuotation } from "../../Services/Quotation/quotation.service";
import PdfDisplayComponent from "./pdgDialog";

const Quotation = ({ rfq }) => {
  const userName = sessionStorage.getItem('userName');
  const address = sessionStorage.getItem('address');
  const contact = sessionStorage.getItem('contact');
  const email = sessionStorage.getItem('email');
  const [totalEstimate, setTotalEstimate] = useState(null);
  const [materialInfo, setMaterialInfo] = useState([{
    materialId: rfq?.materialInfo?.map((material) => material.materialId),
    productId: rfq?.materialInfo?.map((material) => material.productId),
    productName: "",
    productDescription: "",
    UOM: "",
    quantity: "",
    currency: "",
    unitPrice: "",
    estimatedAmount: "",
    partDrawing: [],
    deliveryDate: ""
  }]);

  const [formState, setFormState] = useState({
    preparedBy: rfq?.prepareby,
    date: rfq?.date,
    quotationNo: "",
    validTill: rfq?.validtill,
    project: rfq?.project_name,
    rfqId: rfq?.rfq_id,
    vendorId: rfq?.vendor_id,
    quotationDate : new Date(),
    quotationValidityDate : new Date()
    // totalEstimate: materialInfo?.reduce((sum, material) => sum + (material.estimatedAmount || 0), 0) || 0
  });

  const [terms, setTerms] = useState({
    payment: "",
    income: "",
    packaging: "",
    insurance: "",
    taxes: "",
    others: ""
  })
  const [combinedState, setCombinedState] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info", // Can be "success", "error", "warning", "info"
  });

  const handleTermsChange = (e) => {
    const { name, value } = e.target;
    setTerms((prev) => ({ ...prev, [name]: value }));
  };

  const addMaterial = () => {
    setMaterialInfo([
      ...materialInfo,
      {
        materialId: "",
        productName: "",
        productDescription: "",
        UOM: "",
        quantity: "",
        currency: "",
        unitPrice: "",
        estimatedAmount: "",
        partDrawing: [],
        deliveryDate: ""
      },
    ]);
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const removeMaterial = (index) => {
    setMaterialInfo(materialInfo.filter((_, i) => i !== index));
  };

  // const handleSave = () => {
  //   setIsSaved(true);
  //   const combined = {
  //     ...formState,
  //     materialInfo,
  //     terms
  //   };
  //   setCombinedState(combined);
  //   console.log(combinedState, "combined");
  // };

  const validateForm = () => {
    if (!formState.validTill || !formState.project) {
      setSnackbar({
        open: true,
        message: "Please fill in all required fields.",
        severity: "error",
      });
      return false;
    }
    if (materialInfo.some((material) => !material.unitPrice || !material.currency || !material.deliveryDate || !material.estimatedAmount )) {
      setSnackbar({
        open: true,
        message: "Please complete the material information.",
        severity: "error",
      });
      return false;
    }
    if (!terms.income || !terms.insurance || !terms.packaging || !terms.payment || !terms.taxes) {
      setSnackbar({
        open: true,
        message: "Please complete the terms.",
        severity: "error",
      });
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    const total = materialInfo?.reduce((sum, material) => sum + (material.estimatedAmount || 0), 0);
    setTotalEstimate(total); // This will set the totalEstimate state

    const combined = {
      ...formState,
      materialInfo,
      totalEstimate: total, // Use 'total' here instead of 'totalEstimate'
      terms
    };

     console.log(combined, 'mat');
    setCombinedState(combined);
    const response = await addNewQuotation(combined);
    console.log(response);
    
    if (response) {
      setSnackbar({
        open: true,
        message: "New Quotation Added",
        severity: "success",
      });
    }
    else {
      setSnackbar({
        open: true,
        message: "Failed to add new Quotation",
        severity: "error",
      });
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleMaterialChange = (index, e, field) => {
    const { name, value } = e.target;
    const newMaterials = [...materialInfo];
    newMaterials[index] = { ...newMaterials[index], [name]: value };
    setMaterialInfo(newMaterials);

    if (field === "quantity" || field === "unitPrice") {
      handleEstimatedAmount(index);
    }
  };

  const handleFileChange = (index, e) => {
    const { name, files } = e.target;
    const newMaterials = [...materialInfo];

    if (!newMaterials[index][name]) {
      newMaterials[index][name] = [];
    }

    newMaterials[index][name] = [...newMaterials[index][name], ...files];

    setMaterialInfo(newMaterials);
  };

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  const handleEstimatedAmount = (index) => {
    setMaterialInfo((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
            ...item,
            estimatedAmount: (item.quantity || 0) * (item.unitPrice || 0),
          }
          : item
      )
    );
  };

  useEffect(() => {
    setMaterialInfo(rfq?.materialInfo)
  }, [rfq])

  return (
    <div>
      {!isSaved ? (
        <Box
          id="pdfContent"
          sx={{
            border: styles.thinBorder,
            alignItems: "center",
            margin: "auto",
            padding: "50px",
            width: "80%",
            borderRadius: "20px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              // justifyContent: "space-evenly",
              // alignContent: "space-evenly",
              alignItems: "flex-start",
              padding: "20px",
              paddingX: 2
            }}
          >
            <Box
            // sx={{
            //   display: "flex",
            //   justifyContent: "left",
            //   alignContent: "start",
            //   //margin: "auto",
            //   gap: "50px",
            //   alignItems: "left",
            // }}
            >
              <Box sx={{ display: 'flex', alignContent: 'flex-start', flexDirection: 'column', margin: 'auto ', paddingX : 8 }}>
                <Typography textAlign="left" fontWeight="bold" variant="h6">
                  {userName}
                </Typography>
                <Typography textAlign="left" fontWeight="bold" variant="h6">
                  {address}
                </Typography>
                <Typography textAlign="left" fontWeight="bold" variant="h6">
                  {contact}
                </Typography>
                <Typography textAlign="left" fontWeight="bold" variant="h6">
                  {email}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box>
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{ bgcolor: "ButtonFace" }}
            >
              Quotation / Response To RFQ
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "20px",
              flexWrap: "wrap",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <TextField
                  type="text"
                  name="preparedBy"
                  label="Prepare By"
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.preparedBy}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                />
                <TextField
                  type="text"
                  name="date"
                  label="RFQ Date"
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.date}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                 <TextField
                  type="text"
                  name="quotationNo"
                  label="Quotation No."
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.quotationNo}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                />
              </Box>
              <Box sx={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <TextField
                  type="text"
                  name="validTill"
                  label="Valid Till"
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.validTill}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  type="text"
                  name="project"
                  label="Project"
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.project}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                 <TextField
                  type="date"
                  name="quotationDate"
                  label="Quotation Date."
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.quotationDate}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                />
                 <TextField
                  type="date"
                  name="quotationValidityDate"
                  label="Quotation Validity Date."
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState?.quotationValidityDate}
                  onChange={handleChange}
                  sx={{
                    marginTop: 4,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    minWidth: 400,
                  }}
                />
              </Box>
            </Box>
          </Box>
          <Box sx={{ padding: "20px", display: 'flex', flexDirection: 'column', gap: '10px', }}>
            <Box sx={{ bgcolor: "ButtonFace", display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontWeight: "bold" }} textAlign='center' margin='auto'>
                Material Info
              </Typography>
              <IconButton
                variant="contained"
                color="primary"
                onClick={addMaterial}
                sx={{ position: 'relative', marginTop: "auto", alignItems: 'flex-end', right: 20, marginBottom: 'auto', }}
              >
                <AddIcon />
              </IconButton>
            </Box>
            {materialInfo?.map((materialInfo, index) => (
              <Box key={index} border={styles.thinBorder} paddingBottom='20px' sx={{ borderRadius: '15px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <IconButton
                    variant="contained"
                    color="error"
                    onClick={() => removeMaterial(index)}
                    sx={{ position: 'relative', right: 10, top: 10, bottom: 10, }}
                  >
                    <ClearIcon />
                  </IconButton>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  <TextField
                    type="text"
                    name="productName"
                    label="Product Name"
                    variant="outlined"
                    required
                    aria-readonly
                    margin="normal"
                    value={materialInfo?.productName}
                    onChange={(e) => handleMaterialChange(index, e)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 200
                    }}
                  />
                  <TextField
                    type="text"
                    name="productDescription"
                    label="Product Description"
                    variant="outlined"
                    required
                    aria-readonly
                    margin="normal"
                    value={materialInfo?.productDescription}
                    onChange={(e) => handleMaterialChange(index, e)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 200
                    }}
                  />
                  <TextField
                    type="text"
                    name="UOM"
                    label="UOM"
                    variant="outlined"
                    required
                    margin="normal"
                    aria-readonly
                    value={materialInfo?.UOM}
                    onChange={(e) => handleMaterialChange(index, e)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 150
                    }}
                  />
                  <TextField
                    type="number"
                    name="quantity"
                    label="Quantity"
                    variant="outlined"
                    required
                    margin="normal"
                    value={materialInfo?.quantity}
                    onChange={(e) => handleMaterialChange(index, e, 'quantity')}
                    sx={{

                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 150
                    }}
                  />
                  <FormControl sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                    marginTop: 2, width: 115
                  }}>
                    <InputLabel id="currency-select">Currency</InputLabel>
                    <Select
                      labelId="currency-select"
                      id="currency-select"
                      value={materialInfo?.currency}
                      onChange={(e) => handleMaterialChange(index, e)}
                      name="currency"
                      label="Currency"
                      sx={{

                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                        }
                      }}
                    >
                      {currencies.map((currency) => (
                        <MenuItem key={currency.symbol} value={currency.symbol}>
                          {currency.symbol + ' ' + currency.code}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
                <Box sx={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}>
                  <TextField
                    type="number"
                    name="unitPrice"
                    label="Unit Price"
                    variant="outlined"
                    required
                    margin="normal"
                    value={materialInfo?.unitPrice}
                    onChange={(e) => handleMaterialChange(index, e, 'unitPrice')}
                    sx={{

                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 150
                    }}
                  />
                  <TextField
                    type="text"
                    name="estimatedAmount"
                    label="Estimated Amount"
                    variant="outlined"
                    margin="normal"
                    value={materialInfo?.estimatedAmount || 0}
                    // onChange={() => handleEstimatedAmount(index)}
                    InputProps={{
                      readOnly: true, // Set the input as read-only
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 150,
                    }}
                  />
                  <TextField
                    type="date"
                    name="deliveryDate"
                    label="Delivery Date"
                    variant="outlined"
                    required
                    margin="normal"
                    value={materialInfo.deliveryDate}
                    onChange={(e) => handleMaterialChange(index, e)}
                    sx={{
                      marginTop: 2,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      minWidth: 150,
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
                    <PdfDisplayComponent materialInfo={materialInfo} />
                  </Box>
                </Box>
              </Box>))}
          </Box>
          <Box sx={{ padding: "20px" }}>
            <Box sx={{ bgcolor: "ButtonFace" }}>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Terms & Conditions
              </Typography>
            </Box>
            <Box sx={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}>
              <TextField
                type="text"
                name="packaging"
                label="Packaging & Forwarding Terms"
                variant="outlined"
                required
                margin="normal"
                value={terms.packaging}
                onChange={handleTermsChange}
                sx={{
                  marginTop: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                  minWidth: 450,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                type="text"
                name="insurance"
                label="Insurance Terms"
                variant="outlined"
                required
                margin="normal"
                value={terms.insurance}
                onChange={handleTermsChange}
                sx={{
                  marginTop: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                  minWidth: 450,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                type="text"
                name="taxes"
                label="Taxes"
                variant="outlined"
                required
                margin="normal"
                value={terms.taxes}
                onChange={handleTermsChange}
                sx={{
                  marginTop: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                  minWidth: 450,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Box>
            <Box sx={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}>
              <TextField
                type="text"
                name="payment"
                label="Payment Terms"
                variant="outlined"
                required
                margin="normal"
                value={terms.payment}
                onChange={handleTermsChange}
                sx={{
                  marginTop: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                  minWidth: 680,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                type="text"
                name="income"
                label="Inco Terms"
                variant="outlined"
                required
                margin="normal"
                value={terms.income}
                onChange={handleTermsChange}
                sx={{
                  marginTop: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                  minWidth: 680,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Box>
            <TextField
              type="text"
              name="others"
              multiline
              rows={4}
              label="Other Terms"
              variant="outlined"
              required
              margin="normal"
              fullWidth
              value={terms.others}
              onChange={handleTermsChange}
              sx={{
                marginTop: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
                minWidth: 400,
              }}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Box>
          <Divider />
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "20px",
              padding: "20px",
            }}
          >
            <Button variant="contained" onClick={handleSave}>Save Quote</Button>
          </Box>
          <Snackbar
            open={snackbar.open}
            autoHideDuration={3000}
            onClose={handleSnackbarClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Box>
      ) : (
        <Box>
          <Quote combinedState={combinedState} />
        </Box>
      )}
    </div>
  );
};

export default Quotation;


