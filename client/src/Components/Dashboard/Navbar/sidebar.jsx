import React, { useState } from "react";
import {
    Box,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    IconButton,
    Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const drawerWidth = 240;
const miniDrawerWidth = 64;

export default function MiniVariantDrawer({ cardsToRender, selectedCard, handleCardClick }) {
    const [open, setOpen] = useState(false);

    const toggleDrawer = () => {
        setOpen((prev) => !prev);
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: open ? drawerWidth : miniDrawerWidth,
                flexShrink: 0,
                whiteSpace: "nowrap",
                transition: "width 0.5s ease-in-out",
                "& .MuiDrawer-paper": {
                    width: open ? drawerWidth : miniDrawerWidth,
                    boxSizing: "border-box",
                    backgroundColor: "#f5f5f5",
                    transition: "width 0.5s ease-in-out",
                    overflowX: "hidden",
                },
            }}
        >
            {/* Toggle Button */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: open ? "flex-end" : "center",
                    alignItems: "center",
                    p: 1,
                    height: 56,
                    mt: 1,
                    // backgroundColor : 'rgba(121, 15, 240, 0.77)'
                }}
            >
                <IconButton onClick={toggleDrawer}>
                    {open ? <ArrowBackIosIcon /> : <MenuIcon />}
                </IconButton>
            </Box>

            <Divider />

            <Box sx={{ overflow: "auto" }}>
                <List sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {cardsToRender.map(({ title, icon: Icon, key, badgeCount }) => (
                        <Tooltip key={key} title={!open ? title : ""} placement="right">
                            <ListItemButton
                                selected={selectedCard === key}
                                onClick={() => handleCardClick(key)}
                                sx={{
                                    justifyContent: open ? "initial" : "center",
                                    px: 2.5,
                                    // width : 200
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 0,
                                        mr: open ? 3 : "auto",
                                        justifyContent: "center",
                                        ml: open ? 1 : "auto"
                                    }}
                                >
                                    <Icon
                                        width={24}
                                        height={24}
                                        style={{
                                            fill: selectedCard === key ? "rgba(121, 15, 240, 0.77)" : "inherit",
                                        }}
                                    />
                                </ListItemIcon>
                                {/* {open && <ListItemText primary={title} />} */}
                                <Box
                                    sx={{
                                        overflow: 'hidden',
                                        maxWidth: open ? 200 : 0,
                                        opacity: open ? 1 : 0,
                                        transition: 'all 0.5s ease',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    <ListItemText primary={title} />
                                </Box>
                                {/* {open && badgeCount > 0 && (
                                    <Box
                                        sx={{
                                            ml: 1,
                                            backgroundColor: "#ff1744",
                                            color: "#fff",
                                            borderRadius: "50%",
                                            width: 24,
                                            height: 24,
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            fontSize: 12,
                                        }}
                                    >
                                        {badgeCount}
                                    </Box>
                                )} */}
                                <Box
                                    sx={{
                                        ml: open && badgeCount > 0 ? 1 : 0,
                                        opacity: open && badgeCount > 0 ? 1 : 0,
                                        width: open && badgeCount > 0 ? 24 : 0,
                                        height: open && badgeCount > 0 ? 24 : 0,
                                        backgroundColor: "#ff1744",
                                        color: "#fff",
                                        borderRadius: "50%",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        fontSize: 12,
                                        transition: 'all 0.5s ease',
                                    }}
                                >
                                    {open && badgeCount > 0 && badgeCount}
                                </Box>
                            </ListItemButton>
                        </Tooltip>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
}
