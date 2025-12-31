// import React, { useEffect, useState } from 'react';
// import * as XLSX from 'xlsx';
// import {
//   Box,
//   Button,
//   Card,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
//   Paper,
// } from '@mui/material';

// const ExcelEditor = ({ base64, onSaveBase64 }) => {
//   const [data, setData] = useState([]);
//   const [columns, setColumns] = useState([]);

//   useEffect(() => {
//     if (!base64) return;

//     const base64Content = base64.split(',')[1];
//     const binaryString = atob(base64Content);
//     const binaryData = new Uint8Array(binaryString.length);

//     for (let i = 0; i < binaryString.length; i++) {
//       binaryData[i] = binaryString.charCodeAt(i);
//     }

//     const workbook = XLSX.read(binaryData, { type: 'array' });
//     const sheetName = workbook.SheetNames[0];
//     const worksheet = workbook.Sheets[sheetName];
//     const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

//     if (jsonData.length > 0) {
//       setColumns(Object.keys(jsonData[0]));
//       setData(jsonData);
//     }
//   }, [base64]);

//   const handleCellChange = (rowIndex, colKey, value) => {
//     const updated = [...data];
//     updated[rowIndex][colKey] = value;
//     setData(updated);
//   };

//   const handleSave = () => {
//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

//     const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
//     const newBase64 = `data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${wbout}`;
//     onSaveBase64?.(newBase64);
//   };

//   return (
//     <Card elevation={3} sx={{ p: 2, mt: 3 }}>
//       <Typography variant="h6" gutterBottom>
//         Editable Excel Data
//       </Typography>

//       <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
//         <Table stickyHeader size="small">
//           <TableHead>
//             <TableRow>
//               {columns.map((col, idx) => (
//                 <TableCell key={idx} sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
//                   {col}
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {data.map((row, rowIndex) => (
//               <TableRow key={rowIndex}>
//                 {columns.map((colKey, colIndex) => (
//                   <TableCell key={colIndex}>
//                     <TextField
//                       variant="standard"
//                       value={row[colKey]}
//                       onChange={(e) =>
//                         handleCellChange(rowIndex, colKey, e.target.value)
//                       }
//                       fullWidth
//                       inputProps={{ style: { fontSize: '14px' } }}
//                     />
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
//         <Button variant="contained" onClick={handleSave}>
//           Save to Base64
//         </Button>
//       </Box>
//     </Card>
//   );
// };

// export default ExcelEditor;

import React, { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Box,
  Button,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Paper,
} from '@mui/material';

const ExcelEditor = ({ base64, onSaveBase64, onDataChange }) => {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    if (!base64) return;

    const base64Content = base64.split(',')[1];
    const binaryString = atob(base64Content);
    const binaryData = new Uint8Array(binaryString.length);

    for (let i = 0; i < binaryString.length; i++) {
      binaryData[i] = binaryString.charCodeAt(i);
    }

    const workbook = XLSX.read(binaryData, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

    if (jsonData.length > 0) {
      setColumns(Object.keys(jsonData[0]));
      setData(jsonData);
    }
  }, [base64]);

  const handleCellChange = (rowIndex, colKey, value) => {
    const updated = [...data];
    updated[rowIndex][colKey] = value;
    setData(updated);
  };

  const handleSave = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
    const newBase64 = `data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${wbout}`;

    if (onSaveBase64) onSaveBase64(newBase64);
    if (onDataChange) onDataChange(data);
  };

  return (
    <Card elevation={3} sx={{ p: 2, mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Editable Excel Data
      </Typography>

      <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {columns.map((col, idx) => (
                <TableCell key={idx} sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((colKey, colIndex) => (
                  <TableCell key={colIndex}>
                    <TextField
                      variant="standard"
                      value={row[colKey]}
                      onChange={(e) => handleCellChange(rowIndex, colKey, e.target.value)}
                      fullWidth
                      inputProps={{ style: { fontSize: '14px' } }}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </Box>
    </Card>
  );
};

export default ExcelEditor;
