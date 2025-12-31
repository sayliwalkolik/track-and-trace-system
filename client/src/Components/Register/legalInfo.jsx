import React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { TextField, Box, ListItemText, Checkbox } from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function LegalInfo({ formData, handleChange }) {
  const services = [
    "Capital Item",
    "ABRASIVES",
    "AUTOMOTIVE CONSUMABLES",
    "BEARING BUSHINGS AND BELTINGS",
    "BUILDING MATERIALS",
    "DRILLING ACCESSORIES SURVEY, GEOLOGICAL FOUNDRY IT",
    "CHEMICALS GASES AND CHEMICAL PRODUCT LABORATORY IT",
    "COMMISSARY AND JANITORIAL SUPPLIES",
    "ELECT. & ELECTRONIC COMMODITIES (GENERAL)",
    "ENAMELS PAINTS VARNISHES & THINNERS",
    "EXPLOSIVES",
    "FASTNERS & HARDWARE",
    "Item group Category Missing",
    "HAND TOOLS CUTTING TOOLS TOOLS & TACKLES",
    "MEDICINE & HOSPITAL ITEMS",
    "HOSE AND HOSE FITTINGS",
    "INSULATION MATERIAL",
    "METALS FERROUS",
    "METALS NON-FERROUS",
    "OIL FUELS GREASES AND LUBRICANTS",
    "PACKING SHEETS GASKETS AND OIL SEALS 'O' RINGS",
    "PIPES & PIPE FITTINGS",
    "REFRACTORIES",
    "ROPE CHAINS TACKLES FITTINGS AND MATERIAL HANDLING",
    "STATIONERY PRINTING & PHOTOGRAPHIC MATERIALS",
    "SAFETY AND FIRE FIGHTING EQUIPT.",
    "TEXTILES & CLOTHING MATERIALS",
    "TIMBERS",
    "VALVES AND VALVE PARTS",
    "WELDING AND METALLISING STORES",
    "INSTRUMENTATION",
    "PUMPS & PUMPS SPARES",
    "COMPRESSOR & COMPRESSOR SPARES",
    "FANS AND BLOWERS",
    "MECHANICAL POWER TRANSMISSIONS",
    "FILTERING MIXING & SEPARATING DEVICES",
    "GENERATORS AND MOTORS",
    "ELECTRICAL PANELS & CONTACTORS",
    "ELECTRICAL EQUIPMENTS",
    "CRUSHING AND GRINDING EQUIPT SPARES",
    "WATER TREAT MENT PLANT EQUIPMENT & SPARES",
    "HEAT EXCHANGERS DRYERS COOLING TOWERS",
    "TURBINES",
    "INTERNAL COMBUSTION ENGINES & SPARES",
    "BOILERS AND FURNACES",
    "GARAGE EQUIPT. AND AUTO ELECTR",
    "MACHINE SHOP EQUIPMENTS & SPARES",
    "WELDING EQUIPMENTS & ACCESSORIES",
    "COMMUNICATION EQUIPMENTS",
    "MINE CAR & ACCESSORIES",
    "AUTOMOTIVES",
    "EARTH MOVING EQUIPMENTS",
    "EOT CRANE & ACCESSORIES",
    "DRILLING AND BLASTING",
    "CONVEYING AND HOISTING EQUIPME",
    "AIR CONDITIONING AND REFRIGERATION",
    "COMPUTER & IT'S SPARES",
    "LAB EQUIPMENTS INSTRUMENTS & APPARATUS",
    "SAFETY AND FIRE FIGHTING EQUIP",
    "OSP CONTRACTS",
  ];

  const handleServiceChange = (event) => {
    const {
      target: { value },
    } = event;
    handleChange({
      target: {
        name: "firmServices",
        value: typeof value === "string" ? value.split(" ") : value,
      },
    });
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}>
        <TextField
          label="GST NO"
          name="gstNo"
          type="text"
          value={formData.gstNo}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
          inputProps={{ maxLength: 15 }}
        />
        <TextField
          label="PAN NO"
          name="panNo"
          value={formData.panNo}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
          inputProps={{ maxLength: 10 }}
        />
      </Box>
      <Box sx={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <FormControl fullWidth margin="auto" sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}>
          <InputLabel id="firm-type-label">Firm Type</InputLabel>
          <Select
            labelId="firm-type-label"
            id="firm-type"
            name="firmType"
            input={<OutlinedInput label="Firm Type" />}
            value={formData.firmType}
            onChange={handleChange}
          >
            <MenuItem value="Public Limited Co.">Public Limited Co.</MenuItem>
            <MenuItem value="Partnership Co.">Partnership Co.</MenuItem>
            <MenuItem value="Proprietorship">Proprietorship</MenuItem>
            <MenuItem value="Govt. Sect.">Govt. Sect.</MenuItem>
            <MenuItem value="Others">Others</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}>
          <InputLabel id="firm-status-label">Firm Status</InputLabel>
          <Select
            labelId="firm-status-label"
            id="firm-status"
            name="firmStatus"
            input={<OutlinedInput label="Firm Status" />}
            value={formData.firmStatus}
            onChange={handleChange}
          >
            <MenuItem value="Manufacturer">Manufacturer</MenuItem>
            <MenuItem value="Authorised Dealer">Authorised Dealer</MenuItem>
            <MenuItem value="Stockist/Trader">Stockist/Trader</MenuItem>
            <MenuItem value="Importer/Agent">Importer/Agent</MenuItem>
            <MenuItem value="Service Provider">Service Provider</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}>
          <InputLabel id="msme-status-label">MSME Status</InputLabel>
          <Select
            labelId="msme-status-label"
            id="msme-status"
            name="msmeStatus"
            input={<OutlinedInput label="MSME Status" />}
            value={formData.msmeStatus}
            onChange={handleChange}
          >
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}>
        <TextField
          label="Contact Person Name"
          name="contactPerson"
          value={formData.contactPerson}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
        <TextField
          label="Contact Person Designation"
          name="contactPersonDesignation"
          value={formData.contactPersonDesignation}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
      </Box>
      <Box sx={{ marginTop: "10px" }}>
        <FormControl fullWidth sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}>
          <InputLabel id="firm-services-label">Firm Services</InputLabel>
          <Select
            labelId="firm-services-label"
            id="firm-services"
            name="firmServices"
            multiple
            value={formData.firmServices}
            onChange={handleServiceChange}
            input={<OutlinedInput label="Firm Services" />}
            renderValue={(selected) => selected.join(" ")}
            MenuProps={MenuProps}
          >
            {services.map((service) => (
              <MenuItem key={service} value={service}>
                <Checkbox checked={formData.firmServices.includes(service)} />
                <ListItemText primary={service} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}

export default LegalInfo;
