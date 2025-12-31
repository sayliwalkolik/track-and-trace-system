import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { Divider, IconButton, Typography } from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';

const NotificationPanel = ({ open, message, handleSelected,removeNotification,removeNotifications }) => {
  const [openDrawer, setOpenDrawer] = useState(open);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  
  useEffect(() => {
    if (open) {
      setOpenDrawer(true);
      setOpenSnackbar(true);
    }
  }, [open]);

  const toggleDrawer = (open) => () => {
    setOpenDrawer(open);
    if (open) {
      setOpenSnackbar(true);
    }
  };

  const getElapsedTime = (timestamp) => {
    const now = new Date();
    const elapsedSeconds = Math.floor((now - timestamp) / 1000);

    if (elapsedSeconds < 60) {
      return `${elapsedSeconds}s ago`;
    } else if (elapsedSeconds < 3600) {
      return `${Math.floor(elapsedSeconds / 60)}m ago`;
    } else if (elapsedSeconds < 86400) {
      return `${Math.floor(elapsedSeconds / 3600)}h ago`;
    } else {
      return `${Math.floor(elapsedSeconds / 86400)}d ago`;
    }
  };

  return (
    <div>
      {/* <Button onClick={toggleDrawer(true)}>Open drawer</Button> */}
      <Drawer open={openDrawer} onClose={toggleDrawer(false)} anchor="right">
        <Box sx={{ width: 340, justifyContent: "center" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: 2, paddingX: '15px' }}>
            <Typography textAlign="left" fontSize={18} fontWeight="bold">
              Notifications
            </Typography>
           {message?.length ? <Button variant="contained" size="small" onClick={() => removeNotifications()} sx={{ width: 80, height: 30 }}>
              <Typography fontSize={11}>Clear All</Typography>
            </Button> : []}
          </Box>
          <Divider sx={{ marginTop: "20px" }} />
          {message?.length === 0 ? (
            <Typography textAlign='center' marginTop='20px'>No New Notifications</Typography>
          ) : (
            <Box>
              {message?.map((item) => (
                <MuiAlert
                  key={item.text}
                  color="primary"
                  icon={false}
                  severity="info"
                  sx={{
                    width: "90%",
                    justifyContent: "center",
                    margin: "auto",
                    marginTop: "20px",
                  }}
                >
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, color: 'black' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: 270, height: 20 }}>
                      <Typography textAlign="left" fontWeight="bold">
                        {getElapsedTime(item.timestamp)}
                      </Typography>
                      <IconButton onClick={() => removeNotification(item.text)} size="small">
                        <ClearIcon />
                      </IconButton>
                    </Box>
                    <Typography>{item.text}</Typography>
                  </Box>
                </MuiAlert>
              ))}
            </Box>
          )}
        </Box>
      </Drawer>
    </div>
  );
};

export default NotificationPanel;
