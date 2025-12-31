import {
  Alert,
  Autocomplete,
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
  Paper,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { details, termsConditions } from "./config";
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";
import ScrollableBox from "../../Scrollbar/scrollbar";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import PreparedRFQ from "./preparedRFQ";
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import { getActiveVendors } from "../../Services/Vendor/vendor.service";
import { getProducts } from "../../Services/Product/product.service";
import { getProjects } from "../../Services/Projects/project.service";
import { addNewRFQ } from "../../Services/RFQ/rfq.service";

const PrepareRFQ = () => {
  const date = new Date().getFullYear() + '-' +
    (new Date().getMonth() + 1).toString().padStart(2, '0') + '-' +
    new Date().getDate().toString().padStart(2, '0');

  const userName = sessionStorage.getItem('userName');
  const [formState, setFormState] = useState({
    preparedBy: 'Neilsoft Ltd',
    date: date,
    rfqNo: '',
    validTill: '',
    project: '',
  });

  const [materialInfo, setMaterialInfo] = useState([{
    productId: "",
    productName: "",
    productDescription: "",
    UOM: "",
    quantity: "",
    partDrawing: [],
  }]);

  const addMaterial = () => {
    setMaterialInfo([
      ...materialInfo,
      {
        productId: "",
        productName: "",
        productdDescription: "",
        UOM: "",
        quantity: "",
        partDrawing: null,
      },
    ]);
    setSnackbar({
      open: true,
      message: "Material added successfully!",
      severity: "success",
    });
  };

  const removeMaterial = (index) => {
    setMaterialInfo(materialInfo.filter((_, i) => i !== index));
    setSnackbar({
      open: true,
      message: "Material removed successfully!",
      severity: "warning",
    });
  };

  const [combinedState, setCombinedState] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const [vendors, setVendors] = useState([]);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info", // Can be "success", "error", "warning", "info"
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const fetchVendors = async () => {
    const resp = await getActiveVendors();
    if (resp) {
      setVendors(resp)
    }
  };

  const fetchProducts = async () => {
    const resp = await getProducts();
    if (resp) {
      setProducts(resp);
    }
  };

  const fetchProjects = async () => {
    const resp = await getProjects();
    if (resp) {
      setProjects(resp);
    }
  }

  const handleVendorChange = (event) => {
    setSelectedVendors(event.target.value);
  }

  const handleSave = async () => {
    if (!validateForm()) return;
    // setIsSaved(true);
    const combined = {
      ...formState,
      materialInfo,
      selectedVendors
    };
      
    setCombinedState(combined);
    const response = await addNewRFQ(combined);
    console.log(response, 'resp');

    if (response) {
      setIsSaved(true);
      setSnackbar({
        open: true,
        message: "New RFQ Added & Float to selected vendor",
        severity: "success",
      });
    }
    else {
      setSnackbar({
        open: true,
        message: "Failed to add new RFQ",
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

  const handleProjects = (e) => {
    setSelectedProject(e.target.value);
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  const handleMaterialChange = (index, e) => {
    const { name, value } = e.target;
    if (name === 'quantity') {
        const newMaterials = [...materialInfo];
    newMaterials[index] = { ...newMaterials[index], [name]: Number(value) };
    setMaterialInfo(newMaterials);
    } else {
       const newMaterials = [...materialInfo];
    newMaterials[index] = { ...newMaterials[index], [name]: value };
    setMaterialInfo(newMaterials);
    }
  };

  // const handleFileChange = (index, e) => {
  //   const { name, files } = e.target;
  //   const newMaterials = [...materialInfo];

  //   if (!newMaterials[index][name]) {
  //     newMaterials[index][name] = [];
  //   }

  //   newMaterials[index][name] = [...newMaterials[index][name], ...files];

  //   setMaterialInfo(newMaterials);
  // };

  const handleFileChange = (index, e) => {
    const { name, files } = e.target;
    const newMaterials = [...materialInfo];

    if (!newMaterials[index][name]) {
      newMaterials[index][name] = [];
    }

    // Convert files to base64 and include filetype and filename
    const fileReaders = [];
    const base64Files = [];

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      fileReaders.push(
        new Promise((resolve, reject) => {
          reader.onload = () => {
            const base64String = `data:${file.type};filename:${file.name};base64,` + reader.result.split(",")[1]; // Extract base64 part
            const fileInfo = {
              filename: file.name,
              filetype: file.type,
              base64String: base64String,
            };
            base64Files.push(fileInfo);
            resolve();
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
      );
    });

    console.log(base64Files, 'base');

    Promise.all(fileReaders)
      .then(() => {
        newMaterials[index][name] = [...newMaterials[index][name], ...base64Files];
        setMaterialInfo(newMaterials);
      })
      .catch((error) => {
        console.error("Error converting file to base64:", error);
      });
  };

  const handleProduct = (index, product) => {
    setSelectedProduct(product);
    setMaterialInfo((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
            ...item,
            productId: product.product_id,
            productName: product.product_name,
            productDescription: product.product_desc,
            UOM: product.UOM,
          }
          : item
      )
    );
  };

  // const handleProduct = (index, selectedProduct) => {
  //   console.log(index, selectedProduct, 'pro');
  //   //setSelectedProduct(selectedProduct);
  //   const updatedMaterials = [...materialInfo];
  //   updatedMaterials[index] = {
  //     ...updatedMaterials[index],
  //     productId: selectedProduct.product_id,
  //     productName: selectedProduct.product_name,
  //     productDescription: selectedProduct.product_desc, // make sure this exists in product object
  //     UOM: selectedProduct.UOM, // also ensure this exists
  //   };
  //   setMaterialInfo(updatedMaterials);
  // };


  const handleDownload = () => {
    const input = document.getElementById("pdfContent");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("RFQ.pdf");
    });
  };

  const validateForm = () => {
    if (!formState.validTill || !formState.project) {
      setSnackbar({
        open: true,
        message: "Please fill in all required fields.",
        severity: "error",
      });
      return false;
    }
    if (materialInfo.some((material) => !material.productName || !material.quantity)) {
      setSnackbar({
        open: true,
        message: "Please complete the material information.",
        severity: "error",
      });
      return false;
    }
    return true;
  };

  useEffect(() => {
    fetchVendors();
    fetchProducts();
    fetchProjects();
  }, [])

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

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
              justifyContent: "space-evenly",
              alignContent: "space-evenly",
              alignItems: "center",
              padding: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignContent: "space-between",
                margin: "auto",
                gap: "50px",
                alignItems: "center",
              }}
            >
              <Box sx={{ alignItems: "start" }}>
                <Typography textAlign="left" fontWeight="bold">
                  {details.CONTACT_NAME}
                </Typography>
                <Typography textAlign="left" fontWeight="bold">
                  {details.CONTACT_ADDRESS}
                </Typography>
                <Typography textAlign="left" fontWeight="bold">
                  {details.PHONE}
                </Typography>
                <Typography textAlign="left" fontWeight="bold">
                  {details.EMAIL_ADDRESS}
                </Typography>
              </Box>
              <Box sx={{ alignItems: "end" }}>
                <img
                  src={logo}
                  alt="Robot"
                  width="100%"
                  style={{ maxWidth: "700px", margin: "auto" }}
                />
              </Box>
            </Box>
          </Box>
          <Box>
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{ bgcolor: "ButtonFace" }}
            >
              Request For Quotation (RFQ)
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
                  value={formState.preparedBy}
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
                  name="rfqNo"
                  label="RFQ No."
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState.rfqNo}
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
                  type="date"
                  name="validTill"
                  label="Valid Till"
                  variant="outlined"
                  required
                  margin="normal"
                  value={formState.validTill}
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
                <FormControl
                  variant="outlined"
                  sx={{
                    marginTop: 4,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                >
                  <InputLabel id="project-select-label">Project</InputLabel>
                  <Select
                    labelId="select-project"
                    name="project"
                    value={formState.project?.project_name}
                    onChange={handleProjects}
                    label="Project"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      minWidth: 400,
                    }}
                  >
                    {projects?.map((project) => <MenuItem key={project.project_id} value={project}>{project.project_name}</MenuItem>)}
                  </Select>
                </FormControl>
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
            {materialInfo.map((materialInfo, index) => (
              <Box key={index} border={styles.thinBorder} paddingBottom='20px' sx={{ borderRadius: '15px', }}>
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
                  <FormControl sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                    marginTop: 2
                  }}>
                    <InputLabel id="select-product">Select Product</InputLabel>
                    <Select
                      labelId="select-product"
                      value={materialInfo[index]?.productName}
                      onChange={(e) => handleProduct(index, e.target.value)}
                      sx={{ width: 200 }}
                      input={<OutlinedInput label="Select Product" />}
                    >
                      {products?.map((service) => (
                        <MenuItem key={service.product_id} value={service} >{service.product_name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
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
                    value={materialInfo?.productDescription || ''}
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
                  {/* <TextField
                    type="text"
                    name="quantity"
                    label="Quantity"
                    variant="outlined"
                    required
                    margin="normal"
                    value={materialInfo.quantity}
                    onChange={(e) => handleMaterialChange(index, e)}
                    sx={{

                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 150
                    }}
                  /> */}
                  <Autocomplete
                    freeSolo
                    options={[{ label: "One & More", value: 1 }]}
                    value={
                      typeof materialInfo[index]?.quantity === "number"
                        ? { label: "One & More", value: 1 }
                        : materialInfo[index]?.quantity || ""
                    }
                    onChange={(e, newValue) => {
                      handleMaterialChange(index, {
                        target: {
                          name: "quantity",
                          value: typeof newValue === "object" ? Number(newValue?.value) : Number(newValue) || "",
                        },
                      });
                    }}
                    getOptionLabel={(option) =>
                      typeof option === "string" ? option : option.label
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        name="quantity"
                        label="Quantity"
                        variant="outlined"
                        margin="normal"
                        required
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                          maxWidth: 180,
                        }}
                        onChange={(e) => handleMaterialChange(index, e)}
                      />
                    )}
                  />
                  <TextField
                    type="file"
                    name="partDrawing"
                    label="Part Drawing"
                    variant="outlined"
                    required
                    margin="normal"
                    onChange={(e) => handleFileChange(index, e)}
                    inputProps={{
                      multiple: true,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                      },
                      maxWidth: 250
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Box>
              </Box>))}
            {/* <TableContainer
              sx={{
                ...styles.thinBorder,
                border: '0.5px solid #E5E7EB',
                borderRadius: 3,
                overflowX: "auto",
                mt: 2,
                maxHeight: 600,
              }}
            >
              <Table stickyHeader>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#9847F3" }}>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Product</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Product Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>UOM</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Quantity</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Part Drawing</TableCell>
                    <TableCell sx={{ fontWeight: "bold", backgroundColor: "#9847F3", color: "#fff" }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {materialInfo.map((material, index) => (
                    <TableRow
                      key={index}
                      hover
                      sx={{ transition: "background 0.3s", "&:hover": { backgroundColor: "#f0f8ff" } }}
                    >
                      <TableCell>
                        <FormControl fullWidth size="small">
                          <InputLabel id={`select-product-${index}`}>Select Product</InputLabel>
                          <Select
                            labelId="select-product"
                            value={materialInfo[index]?.productName}
                            onChange={(e) => handleProduct(index, e.target.value)}
                            sx={{ width: 200 }}
                            input={<OutlinedInput label="Select Product" />}
                          >
                            {products?.map((service) => (
                              <MenuItem key={service.product_id} value={service} >{service.product_name}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>
                      <TableCell>
                        <TextField
                          name="productName"
                          value={material.productName}
                          onChange={(e) => handleMaterialChange(index, e)}
                          variant="outlined"
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          name="productDescription"
                          value={material.productDescription || ''}
                          onChange={(e) => handleMaterialChange(index, e)}
                          variant="outlined"
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          name="UOM"
                          value={material.UOM}
                          onChange={(e) => handleMaterialChange(index, e)}
                          variant="outlined"
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          name="quantity"
                          value={material.quantity}
                          onChange={(e) => handleMaterialChange(index, e)}
                          variant="outlined"
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          type="file"
                          name="partDrawing"
                          onChange={(e) => handleFileChange(index, e)}
                          inputProps={{ multiple: true }}
                          InputLabelProps={{ shrink: true }}
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          color="error"
                          onClick={() => removeMaterial(index)}
                          size="small"
                          sx={{
                            backgroundColor: "#ffe6e6",
                            "&:hover": { backgroundColor: "#ffc2c2" },
                          }}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer> */}
          </Box>
          <Box sx={{ padding: "20px" }}>
            <Box sx={{ bgcolor: "ButtonFace" }}>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Select Vendors
              </Typography>
            </Box>
            <FormControl sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
              },
              marginTop: 2
            }}>
              <InputLabel id="select-vendors">Select Vendors</InputLabel>
              <Select
                labelId="select-vendors"
                name="select Vendors"
                multiple
                value={selectedVendors}
                onChange={handleVendorChange}
                renderValue={(selected) =>
                  selected.map((vendor) => vendor.vendor_firm).join(", ")
                }
                sx={{ width: 500 }}
                input={<OutlinedInput label="Select Vendors" />}
              >
                {vendors.map((service) => (
                  <MenuItem key={service.vendor_id} value={service}>
                    <Checkbox checked={selectedVendors.includes(service)} />
                    <ListItemText primary={service.vendor_firm} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
            {/* <Button variant="contained" onClick={handleDownload}>
              Download
            </Button> */}
            <Button variant="contained" onClick={handleSave}>Float To Vendors</Button>
          </Box>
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
      ) : (
        <Box>
          <PreparedRFQ combinedState={combinedState} />
        </Box>
      )}
    </div>
  );
};

export default PrepareRFQ;



