import React, { useState } from "react";
import {
  TextField,
  Box,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

function BasicInfo({ formData, handleChange, handleFileChange }) {
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusedConf, setIsFocusedConf] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const handlePasswordCheck = () => {
    if (formData.password !== confirmPassword) {
      setPasswordError(true);
    } else {
      setPasswordError(false);
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
    if (!emailRegex.test(formData.email)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleToggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(
      (prevShowConfirmPassword) => !prevShowConfirmPassword
    );
  };

  const handleFocusChangePass = (event) => {
    setIsFocusedConf(event.target === document.activeElement);
  };

  const handleFocusChange = (event) => {
    setIsFocused(event.target === document.activeElement);
  };

  return (
    <Box>
      <Box
        sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}
      >
        <TextField
          label="Vendor Name"
          name="vendorName"
          value={formData.vendorName}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={validateEmail}
          fullWidth
          margin="normal"
          required
          error={emailError}
          helperText={emailError ? "Please Enter Valid Email" : ""}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}
      >
        <TextField
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={formData.password}
          onChange={handleChange}
          onBlur={handlePasswordCheck && handleFocusChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
          onFocus={handleFocusChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleTogglePasswordVisibility} edge="end">
                  {showPassword ? (
                    <VisibilityOffIcon
                      color={isFocused ? "primary" : "action"}
                    />
                  ) : (
                    <VisibilityIcon color={isFocused ? "primary" : "action"} />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
          error={passwordError}
          helperText={passwordError ? "Passwords do not match" : ""}
        />
        <TextField
          label="Confirm Password"
          name="confirmPassword"
          value={confirmPassword}
          type={showConfirmPassword ? "text" : "password"}
          onChange={(e) => setConfirmPassword(e.target.value)}
          onBlur={handlePasswordCheck || handleFocusChangePass}
          onFocus={handleFocusChangePass}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleToggleConfirmPasswordVisibility}
                  edge="end"
                >
                  {showConfirmPassword ? (
                    <VisibilityOffIcon
                      color={isFocusedConf ? "primary" : "action"}
                    />
                  ) : (
                    <VisibilityIcon
                      color={isFocusedConf ? "primary" : "action"}
                    />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
          error={passwordError}
          helperText={passwordError ? "Passwords do not match" : ""}
        />
      </Box>
      <TextField
        label="Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
      />
      <Box
        sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}
      >
        <TextField
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
        <TextField
          label="State"
          name="state"
          value={formData.state}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}
      >
        <TextField
          label="Postal Code"
          name="postalCode"
          value={formData.postalCode}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
        <TextField
          label="Country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}
      >
        <TextField
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
        <TextField
          label="Website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          fullWidth
          margin="normal"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </Box>
      <TextField
        label="Vendor Description"
        name="vendorDescription"
        value={formData.vendorDescription}
        onChange={handleChange}
        fullWidth
        margin="normal"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
      />
      <TextField
        label="Additional Info"
        name="additionalInfo"
        type="file"
        onChange={handleFileChange}
        fullWidth
        margin="normal"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
        InputLabelProps={{
          shrink: true,
        }}
      />
    </Box>
  );
}

export default BasicInfo;
