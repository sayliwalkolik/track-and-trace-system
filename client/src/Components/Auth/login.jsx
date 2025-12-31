import React, { useState } from "react";
import {
  Button,
  Box,
  Container,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Checkbox,
  Link,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import logo from "./contribution_10365605-removebg-preview.png";
import Divider from "@mui/material/Divider";
import { ThemeContextProvider, useThemeContext } from "../context/themeContext";
import { useNavigate } from "react-router-dom";
import Snackbar from "@mui/material/Snackbar";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import ToggleButtonComponent from "./toggleButton";
import "./login.css";
import {
  authVendorLogin,
  authCompanyLogin,
} from "../Services/Auth/auth.service";
import { useAuth } from '../context/authContext'

const Login = () => {
  const { darkMode, toggleTheme } = useThemeContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);
  const [message, setMessage] = useState("");
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = useState("vendor");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();
  const {decodeJWTToken } = useAuth();

  localStorage.setItem('key',Math.random(5,5))

  const handleRegister = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      return; // Do nothing on Enter key press
    } else {
      navigate("/register");
    }
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleValue = (val) => {
    setValue(val);
  };

  const handleFocusChange = (event) => {
    setIsFocused(event.target === document.activeElement);
  };

  const handleVendorLogin = async () => {
    try {
      if (!email.trim()) {
        setShowError(true);
        setMessage("Please enter email !!");
        setOpen(true);
        setTimeout(() => {
          setShowError(false);
        }, 3000);
      } else if (!password.trim()) {
        setShowError(true);
        setMessage("Please enter password !!");
        setOpen(true);
        setTimeout(() => {
          setShowError(false);
        }, 3000);
      } else {
        const resp = await authVendorLogin(email, password);
        if (resp) {
          sessionStorage.setItem("userId", resp.userId);
          sessionStorage.setItem("userName", resp.vendor);
          sessionStorage.setItem("token", resp.token);
          sessionStorage.setItem("email", resp.email);
          sessionStorage.setItem("address", resp.address);
          sessionStorage.setItem("contact", resp.contact);
          navigate("/Home/newRFQs");
        } else {
          setShowError(true);
          setMessage("Invalid Credentials!!");
          setOpen(true);
          setTimeout(() => {
            setShowError(false);
            navigate("/");
          }, 3000);
        }
      }
    } catch (error) {
      setShowError(true);
      setMessage(error);
      setOpen(true);
      setTimeout(() => {
        setShowError(false);
        navigate("/");
      }, 3000);
    }
  };

  const handleLoginUser = async () => {
    try {
      
    } catch (error) {
      
    }
  }

  const handleCompanyUserLogin = async () => {
    try {
      if (!email.trim()) {
        setShowError(true);
        setMessage("Please enter email !!");
        setOpen(true);
        setTimeout(() => {
          setShowError(false);
        }, 3000);
      } else if (!password.trim()) {
        setShowError(true);
        setMessage("Please enter password !!");
        setOpen(true);
        setTimeout(() => {
          setShowError(false);
        }, 3000);
      } else {
        const resp = await authCompanyLogin(email, password);
     
        if (resp) {
          const token = resp.token
          decodeJWTToken(token)
          
          navigate("/Home/vendors");
        } else {
          setShowError(true);
          setMessage("Invalid Credentials!!");
          setOpen(true);
          setTimeout(() => {
            setShowError(false);
            navigate("/");
          }, 3000);
        }
      }
    } catch (error) {
      setShowError(true);
      setMessage(error);
      setOpen(true);
      setTimeout(() => {
        setShowError(false);
        navigate("/");
      }, 3000);
    }
  };

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    value === "vendor" ? handleVendorLogin() : handleCompanyUserLogin();
  };

   const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit(event);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "60%",
        margin: "auto",
      }}
    >
      <div>
        <Snackbar
          open={open}
          autoHideDuration={4000}
          onClose={handleClose}
          message="Note archived"
          action={action}
        >
          <Alert
            onClose={handleClose}
            severity="error"
            variant="filled"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      </div>
      <Box
        sx={{
          margin: "auto",
          padding: "45px",
          borderRadius: "20px",
          background: "rgba(255,255,255, 0.24)",
          width: "45%",
          flexWrap: "wrap",
          border: styles.thinBorder,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            margin: "auto",
            flexWrap: "wrap",
          }}
        >
          <ToggleButtonComponent handleValue={handleValue} />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            flexDirection: "row",
            marginTop: "15px",
          }}
        >
          <Box>
            <img
              src={logo}
              alt="Robot"
              width="100%" // Make image responsive by setting width to 100%
              style={{ maxWidth: "75px", borderRadius: "30px" }} // Limit max width to 600px
            />
          </Box>
          <Divider
            orientation="vertical"
            variant="middle"
            flexItem
            sx={{
              fontWeight: "bold",
              marginLeft: "5px",
              marginRight: "8px",
              borderWidth: "1.5px",
              borderColor: "inherit",
            }}
          />
          <Box>
            <Typography
              variant="h6"
              fontSize="25px"
              fontWeight="bold"
              fontFamily=""
              align="center"
              gutterBottom
              sx={{ letterSpacing: 4 }}
            >
              Vendor
            </Typography>
            <Typography
              variant="h6"
              fontSize="15px"
              fontWeight="bold"
              fontFamily=""
              align="center"
              gutterBottom
            >
              Interface Portal
            </Typography>
          </Box>
          <Divider orientation="horizontal" variant="middle" flexItem />
        </Box>
        <Typography
          variant="h6"
          fontSize="xx-large"
          align="center"
          gutterBottom
          fontWeight="bold"
          sx={{ marginTop: "25px" }}
        >
          LOGIN
        </Typography>
        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
          <TextField
            id="outlined-basic"
            type="email"
            label="Username"
            variant="outlined"
            fullWidth
            required
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              marginTop: 4,
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
              },
            }}
          />
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            required
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={handleFocusChange}
            onBlur={handleFocusChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleTogglePasswordVisibility}
                    edge="end"
                  >
                    {showPassword ? (
                      <VisibilityOffIcon
                        color={isFocused ? "primary" : "action"}
                      />
                    ) : (
                      <VisibilityIcon
                        color={isFocused ? "primary" : "action"}
                      />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
              },
            }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ display: "flex", flexWrap: "wrap" }}>
              <Box>
                <Checkbox />
              </Box>
              <Box sx={{ margin: "auto" }}>
                <Typography>Keep Me Logged in</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap" }}>
              <Typography margin="auto" fontWeight="bold" color="primary">
                <Link color="rgba(171, 148, 197, 0.77)">Forgot Password ?</Link>
              </Typography>
            </Box>
          </Box>
          <Button
            variant="outlined"
            color="inherit"
            fullWidth
            type="submit"
            sx={{
              marginTop: "30px",
              color: "rgba(121, 15, 240, 0.77)",
              background: "rgba(121, 15, 240, 0.77)",
              borderRadius: "20px",
            }}
          >
            <Typography color="white" fontWeight="bold">
              Login
            </Typography>
          </Button>
          <Box textAlign="center" marginTop="20px">
            <Typography margin="auto">
              Don't Have An Account?{" "}
              <Link
                component="button"
                variant="body1"
                color="inherit"
                fontWeight="bold"
                onClick={handleRegister}
              >
                Register
              </Link>
            </Typography>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
