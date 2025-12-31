// import React, { useEffect, useState } from 'react';
// import {
//     Box, Typography, Divider, Paper, Table, TableHead, TableRow,
//     TableCell, TableBody, LinearProgress, Tooltip
// } from '@mui/material';
// import { differenceInCalendarDays, parseISO,format } from 'date-fns';
// import { getMSPByPO } from '../../../Services/MSP/msp.service';
// import { details } from '../prepareRFQ/config';
// import TimelineBar from './timeline';

// const MSPView = ({ msp = [] }) => {
//     const [fetchedMSP, setFetchMSP] = useState(null);

//     const fetchMSP = async () => {
//         try {
//             const response = await getMSPByPO(msp?.po_id);
//             console.log(response, 'msp');
//             setFetchMSP(response);
//         } catch (error) {

//         }
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         },
//         progressBox: {
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 1
//         }
//     };

//     useEffect(() => {
//         fetchMSP();
//     }, [])

//     return (
//         <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
//             <Typography variant="h5" fontWeight="bold" gutterBottom>
//                 Project Schedule Overview
//             </Typography>
//             <Divider sx={{ mb: 3 }} />
//             <Box sx={{ textAlign: 'left', padding: 3 }}>
//                 <Typography>PO No : {msp?.po_no}</Typography>
//                 <Typography>Client Name: {details.CONTACT_NAME}</Typography>
//                 <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
//                 <Typography>Client Contact : {details.PHONE}</Typography>
//             </Box>
//             <Divider />
//             <Table size="small">
//                 <TableHead>
//                     <TableRow>
//                         <TableCell><b>Task Name</b></TableCell>
//                         <TableCell><b>Start Date</b></TableCell>
//                         <TableCell><b>Planned End</b></TableCell>
//                         <TableCell><b>Actual End</b></TableCell>
//                         <TableCell><b>Duration</b></TableCell>
//                         <TableCell><b>Status</b></TableCell>
//                         <TableCell><b>Delay</b></TableCell>
//                         <TableCell><b>Completion %</b></TableCell>
//                         <TableCell><b>Progress</b></TableCell>
//                     </TableRow>
//                 </TableHead>

//                 <TableBody>
//                     {fetchedMSP?.map((task, index) => (
//                         <TableRow key={index}>
//                             <TableCell sx={{ width: 250 }}>{task.task_name}</TableCell>
//                             <TableCell>{task.start_date}</TableCell>
//                             <TableCell>{task.end_date}</TableCell>
//                             <TableCell>{task?.actual_end_date || task?.end_date}</TableCell>
//                             <TableCell>{task.duration_days}</TableCell>
//                             <TableCell>{task.status}</TableCell>
//                             <TableCell>{task.delayed_duration}</TableCell>
//                             <TableCell>{task.completion_percent}</TableCell>
//                             {/* <TableCell>
//                                     // Currently Running
//                                 {(() => {
//                                     const start = task.start_date ? parseISO(task.start_date) : null;
//                                     const plannedEnd = task.end_date ? parseISO(task.end_date) : null;
//                                     const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : null;

//                                     if (!start || (!plannedEnd && !actualEnd)) return 'N/A';

//                                     const plannedDuration = plannedEnd ? differenceInCalendarDays(plannedEnd, start) : 0;
//                                     const actualDuration = actualEnd ? differenceInCalendarDays(actualEnd, start) : 0;
//                                     const maxDuration = Math.max(plannedDuration, actualDuration, 1);

//                                     const plannedPercent = Math.round((plannedDuration / maxDuration) * 100);
//                                     const actualPercent = Math.round((actualDuration / maxDuration) * 100);

//                                     return (
//                                         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                             <Box>
//                                                 <Box display="flex" justifyContent="space-between">
//                                                     <Typography variant="caption" color="text.secondary">Planned</Typography>
//                                                     <Typography variant="caption" color="text.secondary">{plannedDuration} days</Typography>
//                                                 </Box>
//                                                 <LinearProgress
//                                                     variant="determinate"
//                                                     value={plannedPercent}
//                                                     color="primary"
//                                                     sx={{ height: 10, borderRadius: 5 }}
//                                                 />
//                                             </Box>
//                                             <Box>
//                                                 <Box display="flex" justifyContent="space-between">
//                                                     <Typography variant="caption" color="text.secondary">Actual</Typography>
//                                                     <Typography variant="caption" color="text.secondary">{actualDuration} days</Typography>
//                                                 </Box>
//                                                 <LinearProgress
//                                                     variant="determinate"
//                                                     value={actualPercent}
//                                                     color="success"
//                                                     sx={{ height: 10, borderRadius: 5 }}
//                                                 />
//                                             </Box>
//                                         </Box>
//                                     );
//                                 })()}
//                             </TableCell> */}

//                             {/* <TableCell>
//                                 {(() => {
//                                     const start = task.start_date ? parseISO(task.start_date) : null;
//                                     const end = task.actual_end_date
//                                         ? parseISO(task.actual_end_date)
//                                         : task.end_date
//                                             ? parseISO(task.end_date)
//                                             : null;

//                                     if (!start || !end) return 'N/A';

//                                     const totalDays = differenceInCalendarDays(end, start) + 1;
//                                     const today = new Date();
//                                     const daysElapsed = Math.min(differenceInCalendarDays(today, start) + 1, totalDays);

//                                     const progressPercent = Math.min((daysElapsed / totalDays) * 100, 100);

//                                     return (
//                                         <Box sx={{ width: '100%', p: 1 }}>
//                                             <Typography variant="caption" color="text.secondary">
//                                                 {format(start, 'MMM d, yyyy')} → {format(end, 'MMM d, yyyy')}
//                                             </Typography>

//                                             <Box
//                                                 sx={{
//                                                     position: 'relative',
//                                                     background: '#eee',
//                                                     height: 12,
//                                                     borderRadius: 5,
//                                                     mt: 1,
//                                                 }}
//                                             >
//                                                 <Box
//                                                     sx={{
//                                                         position: 'absolute',
//                                                         left: 0,
//                                                         top: 0,
//                                                         height: '100%',
//                                                         width: `${progressPercent}%`,
//                                                         backgroundColor: task.actual_end_date ? 'green' : 'orange',
//                                                         borderRadius: 5,
//                                                     }}
//                                                 />
//                                             </Box>

//                                             <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
//                                                 {daysElapsed}/{totalDays} days elapsed
//                                             </Typography>
//                                         </Box>
//                                     );
//                                 })()}
//                             </TableCell> */}

//                             <TableCell>
//                                 <TimelineBar task={task} />
//                             </TableCell>
//                         </TableRow>
//                     ))}
//                 </TableBody>
//             </Table>
//         </Paper>
//     );
// };

// export default MSPView;

// import React, { useEffect, useState } from 'react';
// import {
//     Box, Typography, Divider, Paper, Table, TableHead, TableRow,
//     TableCell, TableBody
// } from '@mui/material';
// import { getMSPByPO } from '../../../Services/MSP/msp.service';
// import { details } from '../prepareRFQ/config';
// import TimelineBar from './timeline';

// const MSPView = ({ msp = [] }) => {
//     const [fetchedMSP, setFetchMSP] = useState(null);

//     const fetchMSP = async () => {
//         try {
//             const response = await getMSPByPO(msp?.po_id);
//             console.log(response, 'msp');
//             setFetchMSP(response);
//         } catch (error) {
//             console.error("Error fetching MSP:", error);
//         }
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         }
//     };

//     useEffect(() => {
//         fetchMSP();
//     }, []);

//     // Group first by product_name, then by process
//     const groupedMSP = fetchedMSP?.reduce((acc, item) => {
//         if (!acc[item.product_name]) {
//             acc[item.product_name] = {};
//         }
//         if (!acc[item.product_name][item.process]) {
//             acc[item.product_name][item.process] = [];
//         }
//         acc[item.product_name][item.process].push(item);
//         return acc;
//     }, {});

//     return (
//         <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
//             <Typography variant="h5" fontWeight="bold" gutterBottom>
//                 Project Schedule Overview
//             </Typography>
//             <Divider sx={{ mb: 3 }} />
//             <Box sx={{ textAlign: 'left', padding: 3 }}>
//                 <Typography>PO No : {msp?.po_no}</Typography>
//                 <Typography>Client Name: {details.CONTACT_NAME}</Typography>
//                 <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
//                 <Typography>Client Contact : {details.PHONE}</Typography>
//             </Box>
//             <Divider />
//             <Table size="small">
//                 <TableHead>
//                     <TableRow>
//                         <TableCell><b>Task Name</b></TableCell>
//                         <TableCell><b>Start Date</b></TableCell>
//                         <TableCell><b>Planned End</b></TableCell>
//                         <TableCell><b>Actual End</b></TableCell>
//                         <TableCell><b>Duration</b></TableCell>
//                         <TableCell><b>Status</b></TableCell>
//                         <TableCell><b>Delay</b></TableCell>
//                         <TableCell><b>Completion %</b></TableCell>
//                         <TableCell><b>Progress</b></TableCell>
//                     </TableRow>
//                 </TableHead>

//                 <TableBody>
//                     {groupedMSP && Object.entries(groupedMSP).map(([productName, processes]) => (
//                         <React.Fragment key={productName}>
//                             {/* Product Header */}
//                             <TableRow>
//                                 <TableCell colSpan={9} sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                     Product: {productName}
//                                 </TableCell>
//                             </TableRow>

//                             {Object.entries(processes).map(([processName, tasks]) => (
//                                 <React.Fragment key={processName}>
//                                     {/* Process Header */}
//                                     <TableRow>
//                                         <TableCell colSpan={9} sx={{ backgroundColor: '#f0f0f0', pl: 4, fontWeight: 'bold' }}>
//                                             Process: {processName}
//                                         </TableCell>
//                                     </TableRow>

//                                     {/* Task Rows */}
//                                     {tasks.map((task, index) => (
//                                         <TableRow key={index}>
//                                             <TableCell sx={{ width: 250 }}>{task.task_name}</TableCell>
//                                             <TableCell>{task.start_date}</TableCell>
//                                             <TableCell>{task.end_date}</TableCell>
//                                             <TableCell>{task?.actual_end_date || task?.end_date}</TableCell>
//                                             <TableCell>{task.duration_days}</TableCell>
//                                             <TableCell>{task.status}</TableCell>
//                                             <TableCell>{task.delayed_duration}</TableCell>
//                                             <TableCell>{task.completion_percent}</TableCell>
//                                             <TableCell>
//                                                 <TimelineBar task={task} />
//                                             </TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </React.Fragment>
//                             ))}
//                         </React.Fragment>
//                     ))}
//                 </TableBody>
//             </Table>
//         </Paper>
//     );
// };

// export default MSPView;

/// previous running code

// import React, { useEffect, useState } from 'react';
// import {
//     Box, Typography, Divider, Paper, Table, TableHead, TableRow,
//     TableCell, TableBody
// } from '@mui/material';
// import { getMSPByPO } from '../../../Services/MSP/msp.service';
// import { details } from '../prepareRFQ/config';
// import TimelineBar from './timeline';
// import { differenceInCalendarDays } from 'date-fns';


// const MSPView = ({ msp = [] }) => {
//     const [fetchedMSP, setFetchMSP] = useState(null);
//     const [projectStart, setProjectStart] = useState('');
//     const [projectEnd, setProjectEnd] = useState('');

//     const fetchMSP = async () => {
//         try {
//             const response = await getMSPByPO(msp?.po_id);
//             console.log(response, 'msp');
//             setFetchMSP(response);
//         } catch (error) {
//             console.error("Error fetching MSP:", error);
//         }
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         }
//     };

//     useEffect(() => {
//         fetchMSP();
//     }, []);

//     // Group first by product_name, then by process
//     const groupedMSP = fetchedMSP?.reduce((acc, item) => {
//         if (!acc[item.product_name]) {
//             acc[item.product_name] = {};
//         }
//         if (!acc[item.product_name][item.process]) {
//             acc[item.product_name][item.process] = [];
//         }
//         acc[item.product_name][item.process].push(item);
//         return acc;
//     }, {});

//     const formatDate = (date) =>
//         date instanceof Date && !isNaN(date)
//             ? date.toISOString().split('T')[0]
//             : '-';

//     return (
//         <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
//             <Typography variant="h5" fontWeight="bold" gutterBottom>
//                 Project Schedule Overview
//             </Typography>
//             <Divider sx={{ mb: 3 }} />
//             <Box sx={{ textAlign: 'left', padding: 3 }}>
//                 <Typography>PO No : {msp?.po_no}</Typography>
//                 <Typography>Client Name: {details.CONTACT_NAME}</Typography>
//                 <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
//                 <Typography>Client Contact : {details.PHONE}</Typography>
//             </Box>
//             <Divider />
//             <Table size="small">
//                 <TableHead>
//                     <TableRow>
//                         <TableCell><b>Task Name</b></TableCell>
//                         <TableCell><b>Start Date</b></TableCell>
//                         <TableCell><b>Planned End</b></TableCell>
//                         <TableCell><b>Actual End</b></TableCell>
//                         <TableCell><b>Duration</b></TableCell>
//                         <TableCell><b>Status</b></TableCell>
//                         <TableCell><b>Delay</b></TableCell>
//                         <TableCell><b>Completion %</b></TableCell>
//                         <TableCell><b>Progress</b></TableCell>
//                     </TableRow>
//                 </TableHead>

//                 <TableBody>
//                     {groupedMSP && Object.entries(groupedMSP).map(([productName, processes]) => {
//                         const allTasks = Object.values(processes).flat();

//                         const startDates = allTasks.map(t => new Date(t.start_date));
//                         const endDates = allTasks.map(t => new Date(t.end_date));
//                         const actualEndDates = allTasks.map(t =>
//                             t.actual_end_date ? new Date(t.actual_end_date) : new Date(t.end_date)
//                         );

//                         const minStart = new Date(Math.min(...startDates));
//                         const maxPlannedEnd = new Date(Math.max(...endDates));
//                         const maxActualEnd = new Date(Math.max(...actualEndDates));
//                         const completion = `${Math.round(
//                             allTasks.reduce((sum, task) => sum + (Number(task.completion_percent) || 0), 0) / allTasks.length
//                         )}`
//                         const projectStartDate = formatDate(minStart);
//                         const projectEndDate = formatDate(maxActualEnd);
//                         console.log(projectStartDate, projectEndDate, 'pro');

//                         const obj = {
//                             start_date: formatDate(minStart),
//                             end_date: formatDate(maxPlannedEnd),
//                             actual_end_date: formatDate(maxActualEnd)
//                         }

//                         return (
//                             <React.Fragment key={productName}>
//                                 {/* Product Header */}
//                                 <TableRow sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>TAG # {productName}</TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(minStart)}</TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(maxPlannedEnd)}</TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(maxActualEnd)}</TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                         {differenceInCalendarDays(maxPlannedEnd, minStart)}
//                                     </TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                         {completion === '100'
//                                             ? 'Completed'
//                                             : completion > '0'
//                                                 ? 'In Progress'
//                                                 : 'Not Started'}

//                                     </TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                         {differenceInCalendarDays(maxActualEnd, maxPlannedEnd)}
//                                     </TableCell>
//                                     <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
//                                         {completion}
//                                     </TableCell>
//                                     <TableCell>
//                                         <TimelineBar task={obj} projectStartDate={projectStartDate} projectEndDate={projectEndDate} />
//                                     </TableCell>
//                                 </TableRow>


//                                 {Object.entries(processes).map(([processName, tasks]) => (
//                                     <React.Fragment key={processName}>
//                                         {/* Process Header */}
//                                         <TableRow>
//                                             <TableCell colSpan={9} sx={{ backgroundColor: '#f0f0f0', pl: 4, fontWeight: 'bold' }}>
//                                                 {processName}
//                                             </TableCell>
//                                         </TableRow>

//                                         {/* Task Rows */}
//                                         {tasks.map((task, index) => (
//                                             <TableRow key={index}>
//                                                 <TableCell sx={{ width: 250 }}>{task.task_name}</TableCell>
//                                                 <TableCell>{task.start_date}</TableCell>
//                                                 <TableCell>{task.end_date}</TableCell>
//                                                 <TableCell>{task?.actual_end_date || task?.end_date}</TableCell>
//                                                 <TableCell>{task.duration_days}</TableCell>
//                                                 <TableCell>{task.status}</TableCell>
//                                                 <TableCell>{task.delayed_duration}</TableCell>
//                                                 <TableCell>{task.completion_percent}</TableCell>
//                                                 <TableCell>
//                                                     <TimelineBar task={task} projectStartDate={projectStartDate} projectEndDate={projectEndDate} />
//                                                 </TableCell>
//                                             </TableRow>
//                                         ))}
//                                     </React.Fragment>
//                                 ))}
//                             </React.Fragment>
//                         );
//                     })}
//                 </TableBody>
//             </Table>
//         </Paper>
//     );
// };

// export default MSPView;


/// new code

import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Divider, Paper, Table, TableHead, TableRow,
    TableCell, TableBody
} from '@mui/material';
import { getMSPByPO, getMSPByPOView } from '../../../Services/MSP/msp.service';
import { details } from '../prepareRFQ/config';
import TimelineBar from './timeline';
import { differenceInCalendarDays } from 'date-fns';
import { addDays } from 'date-fns';

const MSPView = ({ msp = [] }) => {
    const [fetchedMSP, setFetchMSP] = useState(null);

    const fetchMSP = async () => {
        try {
            const response = await getMSPByPOView(msp?.po_id);
            console.log(response, 'msp');
            setFetchMSP(response);
        } catch (error) {
            console.error("Error fetching MSP:", error);
        }
    };

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        }
    };

    useEffect(() => {
        fetchMSP();
    }, []);

    // Step 1: Filter by tag number if provided
    const filteredMSP = fetchedMSP?.filter(item =>
        msp?.tag_no ? item.product_name === msp.tag_no : true
    );

    // Step 2: Deduplicate tasks by product_name + process + task_name
    const uniqueMSP = filteredMSP?.filter(
        (item, index, self) =>
            index === self.findIndex(
                t =>
                    t.product_name === item.product_name &&
                    t.process === item.process &&
                    t.task_name === item.task_name
            )
    );

    // Step 3: Group by product_name → process
    const groupedMSP = uniqueMSP?.reduce((acc, item) => {
        if (!acc[item.product_name]) {
            acc[item.product_name] = {};
        }
        if (!acc[item.product_name][item.process]) {
            acc[item.product_name][item.process] = [];
        }
        acc[item.product_name][item.process].push(item);
        return acc;
    }, {});

    const formatDate = (date) =>
        date instanceof Date && !isNaN(date)
            ? date.toISOString().split('T')[0]
            : '-';

    return (
        <Paper sx={{ ...styles.thinBorder, p: 4, width: '95%', mx: 'auto', borderRadius: 3, overflowX: 'auto' }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
                Project Schedule Overview
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ textAlign: 'left', padding: 3 }}>
                <Typography>PO No : {msp?.po_no}</Typography>
                {/* <Typography>Filtered Tag : {msp?.tag_no || 'All'}</Typography> */}
                <Typography>Client Name: {details.CONTACT_NAME}</Typography>
                <Typography>Client Email : {details.EMAIL_ADDRESS}</Typography>
                <Typography>Client Contact : {details.PHONE}</Typography>
            </Box>
            <Divider />
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell><b>Task Name</b></TableCell>
                        <TableCell><b>Start Date</b></TableCell>
                        <TableCell><b>Planned End</b></TableCell>
                        <TableCell><b>Actual End</b></TableCell>
                        <TableCell><b>Duration</b></TableCell>
                        <TableCell><b>Status</b></TableCell>
                        <TableCell><b>Delay</b></TableCell>
                        <TableCell><b>Completion %</b></TableCell>
                        <TableCell><b>Progress</b></TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {groupedMSP && Object.entries(groupedMSP).map(([productName, processes]) => {
                        const allTasks = Object.values(processes).flat();

                        const startDates = allTasks.map(t => new Date(t.start_date));
                        const endDates = allTasks.map(t => new Date(t.end_date));
                        const actualEndDates = allTasks.map(t =>
                            t.actual_end_date ? new Date(t.actual_end_date) : new Date(t.end_date)
                        );

                        const minStart = new Date(Math.min(...startDates));
                        const maxPlannedEnd = new Date(Math.max(...endDates));
                        const maxActualEnd = new Date(Math.max(...actualEndDates));
                        const completion = `${Math.round(
                            allTasks.reduce((sum, task) => sum + (Number(task.completion_percent) || 0), 0) / allTasks.length
                        )}`;
                        const projectStartDate = formatDate(minStart);
                        const projectEndDate = formatDate(maxActualEnd);
                        const delay = differenceInCalendarDays(maxActualEnd,maxPlannedEnd);
                        const obj = {
                            task_name : productName,
                            start_date: formatDate(minStart),
                            end_date: formatDate(maxActualEnd),
                            actual_end_date: formatDate(maxActualEnd),
                            completion_percent : completion
                        };

                        return (
                            <React.Fragment key={productName}>
                                <TableRow sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>TAG # {productName}</TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(minStart)}</TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(maxPlannedEnd)}</TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>{formatDate(maxActualEnd)}</TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
                                        {/* {differenceInCalendarDays(maxActualEnd, minStart, delay)} */}
                                        {differenceInCalendarDays(maxActualEnd, addDays(minStart, delay))}
                                    </TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
                                        {completion === '100'
                                            ? 'Completed'
                                            : completion > '0'
                                                ? 'In Progress'
                                                : 'Not Started'}
                                    </TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
                                        {/* {differenceInCalendarDays(maxActualEnd, maxPlannedEnd)} */}
                                        {delay}
                                    </TableCell>
                                    <TableCell sx={{ backgroundColor: '#e8f4fd', fontWeight: 'bold' }}>
                                        {completion}% 
                                    </TableCell>
                                    <TableCell>
                                        <TimelineBar task={obj} projectStartDate={projectStartDate} projectEndDate={projectEndDate} />
                                    </TableCell>
                                </TableRow>

                                {Object.entries(processes).map(([processName, tasks]) => (
                                    <React.Fragment key={processName}>
                                        <TableRow>
                                            <TableCell colSpan={9} sx={{ backgroundColor: '#f0f0f0', pl: 4, fontWeight: 'bold' }}>
                                                {processName}
                                            </TableCell>
                                        </TableRow>

                                        {tasks?.map((task, index) => (
                                            <TableRow key={index}>
                                                <TableCell sx={{ width: 250 }}>{task.task_name}</TableCell>
                                                <TableCell>{task.start_date}</TableCell>
                                                <TableCell>{task.end_date}</TableCell>
                                                <TableCell>{task?.actual_end_date || task?.end_date}</TableCell>
                                                <TableCell>{task.duration_days}</TableCell>
                                                <TableCell>{task.status}</TableCell>
                                                <TableCell>{task.delayed_duration}</TableCell>
                                                <TableCell>{task.completion_percent}%</TableCell>
                                                <TableCell>
                                                    <TimelineBar task={task} projectStartDate={projectStartDate} projectEndDate={projectEndDate} />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </React.Fragment>
                        );
                    })}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default MSPView;



