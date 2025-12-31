import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { IconButton } from "@mui/material";
import Badge from "@mui/material/Badge";

const DashboardCard = ({ title, icon, cardClick, selected, badgeCount }) => {
  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <Card
      sx={{
        width: "300px",
        height: "140px",
        border: styles.thinBorder,
        display: "flex",
        justifyContent: "center",
        cursor: "pointer",
        alignItems: "center",
        borderRadius: "15px",
        boxShadow: selected
          ? "0 4px 12px rgba(149, 19, 230, 0.25)"
          : styles.thinBorder.boxShadow,
        "&:hover,&.Mui-selected": {
          opacity: 1,
          boxShadow: "0 4px 12px rgba(149, 19, 230, 0.25)",
        },
      }}
      onClick={cardClick}
    >
      <CardContent>
        <Badge
          badgeContent={badgeCount > 0 ? badgeCount : null}
          color="primary"
        >
          <IconButton sx={{ color: selected ? "#5197F6" : "none" }} disabled>
            {icon}
          </IconButton>
        </Badge>

        <Typography
          sx={{ fontSize: 20, margin: "auto" }}
          color={selected ? "primary" : "inherit"}
          fontWeight="bold"
          gutterBottom
        >
          {title.toUpperCase()}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
