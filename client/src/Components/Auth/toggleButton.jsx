import React, { useState } from "react";
import {
  Box,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useThemeContext } from "../context/themeContext";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import "./login.css";
// import { useNavigate } from 'react-router-dom';

const StyledToggleButton = styled(ToggleButton)(({ selected }) => ({
  //width: "100px",
  height: "30px",
  // background:"rgba(255, 255, 255, 0.37)",
  borderRadius: "5px",
  // transition: "background-color 0.5s ease",
  boxShadow: selected ? "0 1px 2px" : "none",
  "&.Mui-selected": {
    animation: selected === "gateway" ? "fadeIn 3s" : "fadeOut 3s",
    backgroundColor: "rgba(255, 255, 255, 0.37)",
    color: "#202020",
    borderRadius: "5px",
    boxShadow: "0 1px 2px",
    transition: "background-color 3s ease",
  },
  "&.Mui-disabled": {
    opacity: 1, // Maintain the opacity for the selected disabled button
    backgroundColor: "#FFFFFF", // Light gray background for disabled state
  },
  "&:hover": {
    opacity: 1,
    backgroundColor: "transparent",
  },
}));

const ToggleButtonComponent = ({ handleValue }) => {
  const { darkMode, toggleTheme } = useThemeContext();
  const [value, setValue] = useState("vendor");
  // const navigate = useNavigate();

  const handleChange = (event, newValue) => {
    if (newValue !== null) {
      setValue(newValue);
    }
  };

  const handleGateways = () => {
    handleValue("vendor");
  };

  const handleNodes = () => {
    handleValue("company");
  };

  return (
    <Box>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleChange}
        aria-label="toggle button group"
        sx={{
          justifyContent: "center",
          padding: "5px",
          // width: "300px",
          gap: "5px",
          bgcolor: "rgba(128, 33, 236, 0.31)",
          borderRadius: "10px",
          flexWrap: "wrap",
        }}
      >
        <StyledToggleButton
          value="vendor"
          aria-label="vendor"
          selected={value === "vendor"}
          sx={{ border: "none" }}
          onClick={handleGateways}
          disabled={value === "vendor"}
        >
          Vendor
        </StyledToggleButton>
        <StyledToggleButton
          value="company"
          aria-label="company"
          selected={value === "company"}
          sx={{ border: "none" }}
          onClick={handleNodes}
          disabled={value === "company"}
        >
          Admin
        </StyledToggleButton>
        <IconButton
          size="small"
          color="inherit"
          onClick={toggleTheme}
          sx={{ fontSize: "small", borderRadius: "5px" }}
        >
          {darkMode ? (
            <Brightness7Icon fontSize="small" />
          ) : (
            <Brightness4Icon fontSize="small" />
          )}
        </IconButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default ToggleButtonComponent;
