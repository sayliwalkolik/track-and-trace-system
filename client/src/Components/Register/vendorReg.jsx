import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Snackbar,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Divider,
} from "@mui/material";
import BasicInfo from "./basicInfo";
import LegalInfo from "./legalInfo";
import FinancialInfo from "./finanacialInfo";
import Submit from "./submit";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DoneIcon from "@mui/icons-material/Done";
import { vendorRegister } from "../Services/Register/register.service";

const steps = ["Basic Info", "Legal Info", "Financial Info", "Submit"];

function VendorRegistration() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState({
    vendorName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    phone: "",
    email: "",
    password: "",
    website: "",
    vendorDescription: "",
    additionalInfo: null,
    gstNo: "",
    panNo: "",
    firmType: "",
    firmStatus: "",
    msmeStatus: "",
    contactPerson: "",
    contactPersonDesignation: "",
    firmServices: [],
    bankName: "",
    branchName: "",
    beneficiaryName: "",
    accountNo: null,
    bankAddress: "",
  });
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep === 0 && !validateBasicInfo()) return;
    if (currentStep === 1 && !validateLegalInfo()) return;
    if (currentStep === 2 && !validateFinancialInfo()) return;

    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const handleServiceChange = (event) => {
    const { value } = event.target;
    setFormData({
      ...formData,
      firmServices: typeof value === 'string' ? value.split(',') : value,
    });
  };

  const handleSubmit = async () => {
    try {
      const resp = await vendorRegister(formData);
      console.log(resp,formData);
      if (resp) {
        setMessage("Vendor Registered successfully");
        setOpen(true);
        setTimeout(() => {
          setOpen(false);
          navigate("/");
        }, 3000); 
      } else {
        showError(true);
        setMessage("Vendor Registration failed successfully");
        setOpen(true);
        setTimeout(() => {
          showError(false)
          setOpen(false);
        }, 3000);
      }
    } catch (error) {
      setMessage("Form submission failed");
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  const showValidationError = (msg) => {
    setShowError(true);
    setMessage(msg);
    setOpen(true);
    setTimeout(() => {
      setShowError(false);
    }, 3000);
  };

  const validateBasicInfo = () => {
    if (!formData.vendorName.trim()) {
      showValidationError("Please enter vendor name !!");
      return false;
    } else if (!formData.email.trim()) {
      showValidationError("Please enter email !!");
      return false;
    } else if (!formData.address.trim()) {
      showValidationError("Please enter address !!");
      return false;
    } else if (!formData.city.trim()) {
      showValidationError("Please enter city !!");
      return false;
    } else if (!formData.state.trim()) {
      showValidationError("Please enter state !!");
      return false;
    } else if (!formData.postalCode.trim()) {
      showValidationError("Please enter postal code !!");
      return false;
    } else if (!formData.country.trim()) {
      showValidationError("Please enter country !!");
      return false;
    } else if (!formData.phone.trim()) {
      showValidationError("Please enter phone !!");
      return false;
    } 
    // else if (!formData.additionalInfo) {
    //   showValidationError("Please enter additional info !!");
    //   return false;
    // }
    return true;
  };

  const validateLegalInfo = () => {
    if (!formData.gstNo.trim()) {
      showValidationError("Please enter gst no !!");
      return false;
    } else if (!formData.panNo.trim()) {
      showValidationError("Please enter pan no !!");
      return false;
    } else if (!formData.firmType.trim()) {
      showValidationError("Please enter firm type !!");
      return false;
    } else if (!formData.firmStatus.trim()) {
      showValidationError("Please enter firm status !!");
      return false;
    } else if (!formData.msmeStatus.trim()) {
      showValidationError("Please enter msme status !!");
      return false;
    } else if (!formData.contactPerson.trim()) {
      showValidationError("Please enter contact person !!");
      return false;
    } else if (!formData.contactPersonDesignation.trim()) {
      showValidationError("Please enter contact person designation !!");
      return false;
    } 
    // else if (!formData.firmServices.trim()) {
    //   showValidationError("Please enter firm services !!");
    //   return false;
    // }
    return true;
  };

  const validateFinancialInfo = () => {
    if (!formData.bankName.trim()) {
      showValidationError("Please enter bank name !!");
      return false;
    } else if (!formData.branchName.trim()) {
      showValidationError("Please enter branch name !!");
      return false;
    } else if (!formData.beneficiaryName.trim()) {
      showValidationError("Please enter beneficiary name !!");
      return false;
    }
     else if (!formData.accountNo) {
      showValidationError("Please enter account no !!");
      return false;
    } 
    else if (!formData.bankAddress.trim()) {
      showValidationError("Please enter bank address !!");
      return false;
    }
    return true;
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <Box
        sx={{
          width: "45%",
          padding: "45px",
          borderRadius: "20px",
          bgcolor: "background.paper",
          border: styles.thinBorder,
        }}
      >
        <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
          Vendor Registration
        </Typography>
        <Divider sx={{ margin: "10px" }} />
        <Stepper activeStep={currentStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {currentStep === 0 && (
          <BasicInfo
            formData={formData}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
          />
        )}
        {currentStep === 1 && (
          <LegalInfo formData={formData} handleChange={handleChange} handleServiceChange={handleServiceChange} />
        )}
        {currentStep === 2 && (
          <FinancialInfo
            formData={formData}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
          />
        )}
        {currentStep === 3 && <Submit formData={formData} />}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          {currentStep > 0 && (
            <Button
              color="primary"
              size="large"
              onClick={handleBack}
              variant="contained"
              sx={{
                borderRadius: "50%",
                minWidth: "48px",
                width: "48px",
                height: "48px",
                padding: "0",
              }}
            >
              <ArrowBackIcon />
            </Button>
          )}
          {currentStep < steps.length - 1 && (
            <Button
              color="primary"
              size="small"
              onClick={handleNext}
              variant="contained"
              sx={{
                borderRadius: "50%",
                minWidth: "48px",
                width: "48px",
                height: "48px",
                padding: "0",
              }}
            >
              <ArrowForwardIcon />
            </Button>
          )}
          {currentStep === steps.length - 1 && (
            <Button
              onClick={handleSubmit}
              variant="contained"
              sx={{
                borderRadius: "50%",
                minWidth: "48px",
                width: "48px",
                height: "48px",
                padding: "0",
              }}
            >
              <DoneIcon />
            </Button>
          )}
        </Box>
      </Box>
      <Snackbar open={open} autoHideDuration={4000} onClose={handleClose}>
        <Alert onClose={handleClose} severity={showError ? "error" : "success"} sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default VendorRegistration;
