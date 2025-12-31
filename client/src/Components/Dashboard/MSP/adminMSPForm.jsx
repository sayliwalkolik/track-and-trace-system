// import React, { useEffect, useState } from 'react';
// import {
//   Box, Button, TextField, Typography, Slider, Select, MenuItem,
//   InputLabel, FormControl, OutlinedInput, Checkbox, ListItemText,
//   IconButton, Divider, Table, TableHead, TableRow, TableCell,
//   TableBody, Paper,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import { Delete, Add } from '@mui/icons-material';
// import { getMSPByPO, updateMSP } from '../../../Services/MSP/msp.service';
// import { details } from '../prepareRFQ/config';
// import { useNavigate } from 'react-router-dom';

// const statusOptions = ['Not Started', 'In Progress', 'Completed', 'On Hold'];

// const MSPUpdateForm = ({ msp }) => {
//   const [tasks, setTasks] = useState([]);
//   const [isSaved, setIsSaved] = useState(false);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "info",
//   });
//   const navigate = useNavigate('')
//   const vendorId = sessionStorage.getItem('userId');

//   const createInitialTask = () => ({
//     task_name: '',
//     start_date: '',
//     end_date: '',
//     actual_end_date: '',
//     duration_days: '',
//     status: '',
//     completion_percent: 0,
//     delayed_duration: '',
//     po_id: msp?.po_id,
//     po_no: msp?.po_no,
//     vendor_id: vendorId
//   });

//   const fetchMSP = async () => {
//     try {
//       const response = await getMSPByPO(msp?.po_id);
//       console.log(response, 'msp');
//       setTasks(response);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleTaskChange = (index, name, value) => {
//      const updated = [...tasks];

//         if (name === 'start_date' || name === 'end_date' || name === 'actual_end_date') {
//             updated[index][name] = value; // keep raw Date object for accuracy

//             const start = new Date(updated[index].start_date);
//             const end = new Date(updated[index].end_date);
//             const actualEnd = new Date(updated[index].actual_end_date);

//             if (!isNaN(start) && !isNaN(end) && !isNaN(actualEnd)) {
//                 const diffTime = Math.abs(end - start);
//                 const endDiffTime = Math.abs(end - actualEnd);
//                 const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//                 const endDiffDays = Math.ceil(endDiffTime / (1000 * 60 * 60 * 24));
//                 updated[index].duration_days = diffDays;
//                 updated[index].delayed_duration = endDiffDays;
//             }
//         } else {
//             updated[index][name] = value;
//         }

//         setTasks(updated);
//   };

//   const handleSliderChange = (index, value) => {
//     handleTaskChange(index, 'completion_percent', value);
//   };

//   const handleMultiSelect = (index, name) => (e) => {
//     const { value } = e.target;
//     handleTaskChange(index, name, typeof value === 'string' ? value.split(',') : value);
//   };

//   const addTaskRow = () => setTasks([...tasks, createInitialTask()]);
//   const removeTaskRow = (index) => {
//     const updated = [...tasks];
//     updated.splice(index, 1);
//     setTasks(updated);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log('Submitted Tasks:', tasks);
//     try {
//       const response = await updateMSP(tasks);
//       console.log(response, 'mspresp');

//       if (response && response.message) {
//         setIsSaved(true);
//         setSnackbar({
//           open: true,
//           message: "Update MSP Successfully",
//           severity: "success",
//         });

//         setTimeout(() => {
//           navigate('/Home/allMSP');
//         }, 5000);
//       } else {
//         setIsSaved(true);
//         setSnackbar({
//           open: true,
//           message: response?.message || "Failed to update MSP",
//           severity: "error",
//         });
//       }
//     } catch (error) {
//       console.error("Error update MSP:", error);
//       setSnackbar({
//         open: true,
//         message: "An unexpected error occurred",
//         severity: "error",
//       });
//     }
//   };

//   const handleSnackbarClose = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const styles = {
//     thinBorder: {
//       border: "0.5px solid #E5E7EB",
//       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//       backgroundColor: "rgba(255,255,255, 0.24)",
//     },
//   };

//   useEffect(() => {
//     fetchMSP();
//   }, [])

//   return (
//     <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
//       <Typography variant="h5" fontWeight="bold" gutterBottom>
//         Update Project Schedule
//       </Typography>
//       <Divider sx={{ mb: 3 }} />
//       <Box sx={{ textAlign: 'left', padding: 3 }}>
//         <Typography>PO No : {msp?.po_no}</Typography>
//         <Typography>Project : {msp?.project_name}</Typography>
//         <Typography>Client Name: {details.CONTACT_NAME}</Typography>
//         <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
//         <Typography>Client Contact : {details.PHONE}</Typography>
//       </Box>
//       <Divider />
//       <form onSubmit={handleSubmit}>
//         <Table size="small">
//           <TableHead>
//             <TableRow>
//               <TableCell><b>Task Name</b></TableCell>
//               <TableCell><b>Start Date</b></TableCell>
//               <TableCell><b>Planned End</b></TableCell>
//               <TableCell><b>Actual End</b></TableCell>
//               <TableCell><b>Duration</b></TableCell>
//               <TableCell><b>Status</b></TableCell>
//               <TableCell><b>Completion %</b></TableCell>
//               <TableCell><b>Delay</b></TableCell>
//               <TableCell><b>Action</b></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {tasks?.map((task, index) => (
//               <TableRow key={index}>
//                 <TableCell>
//                   <TextField
//                     name="task_name"
//                     value={task.task_name}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <TextField
//                     type="date"
//                     name="start_date"
//                     value={task.start_date}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                     aria-readonly
//                     disabled={task.start_date}
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <TextField
//                     type="date"
//                     name="end_date"
//                     value={task.end_date}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                     aria-readonly
//                     disabled={task.end_date}
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <TextField
//                     type="date"
//                     name="actual_end_date"
//                     value={task.actual_end_date}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                   />
//                 </TableCell>
//                 <TableCell sx={{ width: 120 }}>
//                   <TextField
//                     name="duration_days"
//                     type="number"
//                     value={task.duration_days}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                     disabled
//                   />
//                 </TableCell>
//                 <TableCell sx={{ minWidth: 140 }}>
//                   <FormControl fullWidth size="small">
//                     <Select
//                       name="status"
//                       value={task.status}
//                       onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     >
//                       {statusOptions.map(status => (
//                         <MenuItem key={status} value={status}>{status}</MenuItem>
//                       ))}
//                     </Select>
//                   </FormControl>
//                 </TableCell>
//                 <TableCell sx={{ minWidth: 140 }}>
//                   <Slider
//                     value={task.completion_percent}
//                     onChange={(_, val) => handleSliderChange(index, val)}
//                     step={1}
//                     min={0}
//                     max={100}
//                     valueLabelDisplay="auto"
//                   />
//                 </TableCell>
//                 <TableCell sx={{ width: 75 }}>
//                   <TextField
//                     name="delayed_duration"
//                     value={task.delayed_duration}
//                     onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
//                     size="small"
//                     fullWidth
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <IconButton onClick={() => removeTaskRow(index)} color="error">
//                     <Delete />
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//         <Box mt={3} display="flex" justifyContent="space-between">
//           <Button variant="outlined" startIcon={<Add />} onClick={addTaskRow}>
//             Add Task
//           </Button>
//           <Button type="submit" variant="contained" color="primary">
//             Submit All
//           </Button>
//         </Box>
//       </form>
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Paper>
//   );
// };

// export default MSPUpdateForm;


import React, { useEffect, useState } from 'react';
import {
  Box, Button, TextField, Typography, Slider, Select, MenuItem,
  FormControl, Divider, Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Snackbar, Alert, IconButton
} from '@mui/material';
import { Delete, Add } from '@mui/icons-material';
import { getMSPByPO, getMSPByPOUpdate, updateMSP } from '../../../Services/MSP/msp.service';
import { details } from '../prepareRFQ/config';
import { useNavigate } from 'react-router-dom';

const statusOptions = ['Not Started', 'In Progress', 'Completed', 'On Hold'];
const processOptions = ['Procurement', 'Manufacturing', 'Inspection', 'Dispatch', 'FAT'];

const MSPUpdateForm = ({ msp }) => {
  const [tasks, setTasks] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });
  const navigate = useNavigate();
  const vendorId = sessionStorage.getItem('userId');
  const tagOptions = Array.from(
    new Map(
      (Array.isArray(tasks) ? tasks : [])
        .flatMap(item => item.materialInfo || []) // safely flatten all materialInfo arrays
        .map(tag => [tag.productId, tag]) // ensure uniqueness using productId
    ).values()
  );

  console.log(tagOptions,'tags');
  

  const createInitialTask = () => ({
    tag_no: '',
    process: '',
    task_name: '',
    start_date: '',
    end_date: '',
    actual_end_date: '',
    duration_days: '',
    status: '',
    completion_percent: 0,
    delayed_duration: '',
    po_id: msp?.po_id,
    po_no: msp?.po_no,
    vendor_id: vendorId
  });

  const fetchMSP = async () => {
    try {
      const response = await getMSPByPOUpdate(msp?.po_id);
      console.log(response);
    //   const filteredMSP = response?.filter(
    //     (item, index, self) =>
    //         index === self.findIndex(
    //             t =>
    //                 t.product_name === item.product_name &&
    //                 t.process === item.process &&
    //                 t.task_name === item.task_name
    //         )
    // ).sort((a, b) => a.product_name.localeCompare(b.product_name));
    //   console.log(filteredMSP, 'tasks');
      setTasks(response);
    } catch (error) {
      console.log(error);
    }
  };

  const handleTaskChange = (index, name, value) => {
    const updated = [...tasks];

    if (name === 'start_date' || name === 'end_date' || name === 'actual_end_date') {
      updated[index][name] = value;

      const start = new Date(updated[index].start_date);
      const end = new Date(updated[index].end_date);
      const actualEnd = new Date(updated[index].actual_end_date);

      if (!isNaN(start) && !isNaN(end)) {
        const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        updated[index].duration_days = duration > 0 ? duration : 0;
      }

      if (!isNaN(actualEnd) && !isNaN(end)) {
        const delay = Math.ceil((actualEnd - end) / (1000 * 60 * 60 * 24));
        updated[index].delayed_duration = delay > 0 ? delay : 0;
      }
    } else {
      updated[index][name] = value;
    }

    setTasks(updated);
  };

  const handleSliderChange = (index, value) => {
    handleTaskChange(index, 'completion_percent', value);
  };

  const addTaskRow = () => setTasks([...tasks, createInitialTask()]);
  const removeTaskRow = (index) => {
    const updated = [...tasks];
    updated.splice(index, 1);
    setTasks(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await updateMSP(tasks);
      console.log(response,'resp');
      
      if (response?.message) {
        setSnackbar({
          open: true,
          message: "Updated MSP Successfully",
          severity: "success",
        });

        setTimeout(() => {
          navigate('/Home/allMSP');
        }, 3000);
      } else {
        setSnackbar({
          open: true,
          message: response?.message || "Failed to update MSP",
          severity: "error",
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: "An unexpected error occurred",
        severity: "error",
      });
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  useEffect(() => {
    fetchMSP();
  }, []);

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Update Project Schedule
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box sx={{ textAlign: 'left', padding: 3 }}>
        <Typography>PO No : {msp?.po_no}</Typography>
        <Typography>Project : {msp?.project_name}</Typography>
        <Typography>Client Name: {details.CONTACT_NAME}</Typography>
        <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
        <Typography>Client Contact : {details.PHONE}</Typography>
      </Box>
      <Divider />

      <form onSubmit={handleSubmit}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell><b>Tag No</b></TableCell>
              <TableCell><b>Process</b></TableCell>
              <TableCell><b>Task Name</b></TableCell>
              <TableCell><b>Start Date</b></TableCell>
              <TableCell><b>Planned End</b></TableCell>
              <TableCell><b>Actual End</b></TableCell>
              <TableCell><b>Duration</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Completion %</b></TableCell>
              <TableCell><b>Delay</b></TableCell>
              {/* <TableCell><b>Action</b></TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks?.map((task, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Select
                    name="tag_no"
                    value={
                      task.tag_no ||
                      task.materialInfo?.find(tag => tag.productId === task.material_id)?.productId ||
                      ''
                    }
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    displayEmpty
                    disabled={task?.msp_id}
                  >
                    <MenuItem value="" disabled>
                      Select Tag
                    </MenuItem>
                    {tagOptions?.map((tag) => (
                      <MenuItem key={tag.productId} value={tag.productId}>
                        {tag.productName}
                      </MenuItem>
                    ))}
                  </Select>
                </TableCell>
                <TableCell>
                  <Select
                    name="process"
                    value={task.process}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    displayEmpty
                    disabled={task?.msp_id}
                  >
                    <MenuItem value="" disabled>Select Process</MenuItem>
                    {processOptions.map((option, i) => (
                      <MenuItem key={i} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </TableCell>
                <TableCell>
                  <TextField
                    name="task_name"
                    value={task.task_name}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    disabled={task?.msp_id}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    type="date"
                    name="start_date"
                    value={task.start_date}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    disabled={task?.msp_id}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    type="date"
                    name="end_date"
                    value={task.end_date}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    disabled={task?.msp_id}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    type="date"
                    name="actual_end_date"
                    value={task.actual_end_date}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                  />
                </TableCell>
                <TableCell sx={{ width: 120 }}>
                  <TextField
                    name="duration_days"
                    type="number"
                    value={task.duration_days}
                    size="small"
                    fullWidth
                    disabled
                  />
                </TableCell>
                <TableCell sx={{ minWidth: 140 }}>
                  <FormControl fullWidth size="small">
                    <Select
                      name="status"
                      value={task.status}
                      onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    >
                      {statusOptions.map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell sx={{ minWidth: 140 }}>
                  <Slider
                    value={task.completion_percent}
                    onChange={(_, val) => handleSliderChange(index, val)}
                    step={1}
                    min={0}
                    max={100}
                    valueLabelDisplay="auto"
                  />
                </TableCell>
                <TableCell sx={{ width: 75 }}>
                  <TextField
                    name="delayed_duration"
                    value={task.delayed_duration}
                    onChange={(e) => handleTaskChange(index, e.target.name, e.target.value)}
                    size="small"
                    fullWidth
                    disabled
                  />
                </TableCell>
                {/* <TableCell>
                  <IconButton onClick={() => removeTaskRow(index)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell> */}
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Box mt={3} display="flex" justifyContent="space-between">
          <Button variant="outlined" startIcon={<Add />} onClick={addTaskRow}>
            Add Task
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Submit All
          </Button>
        </Box>
      </form>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default MSPUpdateForm;
