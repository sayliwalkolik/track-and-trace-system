import React, { useState } from 'react';
import { Tabs, Tab, Box, Typography, Divider } from '@mui/material';
import ActiveVendors from '../ActiveVendors/activeVendors';
import RejectedVendors from '../RejectedVendors/rejectedVendors';
import NewRegisteredVendors from '../NewRegisteredVendors/newRegisteredVendors';

const TabPanel = ({ children, value, index }) => {
    return (
        <div hidden={value !== index}>
            {value === index && (
                <Box p={2}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
};

const Vendors = () => {
    const [tabIndex, setTabIndex] = useState(0);

    const handleTabChange = (event, newValue) => {
        setTabIndex(newValue);
    };

      const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };


    return (
        <Box sx={{ width: '85%', margin : 'auto', borderRadius : 3, py : 2 }}>
            {/* <Typography variant='h6' fontWeight='bold'>All Vendors</Typography>
            <Divider /> */}
            <Tabs value={tabIndex} onChange={handleTabChange} centered sx={{ mt : 2}}>
                <Tab label="Active Vendors" />
                <Tab label="Rejected Vendors" />
                <Tab label="New Vendors" />
            </Tabs>

            <TabPanel value={tabIndex} index={0}>
                <ActiveVendors />
            </TabPanel>
            <TabPanel value={tabIndex} index={1}>
                <RejectedVendors />
            </TabPanel>
            <TabPanel value={tabIndex} index={2}>
                <NewRegisteredVendors />
            </TabPanel>
        </Box>
    );
};

export default Vendors;
