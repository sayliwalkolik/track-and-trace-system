///previouse working code

// import React from 'react';
// import { Box, Typography } from '@mui/material';
// import {
//   format,
//   addDays,
//   differenceInCalendarDays,
//   parseISO,
//   isAfter,
//   isBefore,
//   min as minDate,
//   max as maxDate,
// } from 'date-fns';

// const TimelineBar = ({ task }) => {
//     console.log(task,'tk');

//   const start = task.start_date ? parseISO(task.start_date) : null;
//   const plannedEnd = task.end_date ? parseISO(task.end_date) : null;
//   const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : null;

//   if (!start || (!plannedEnd && !actualEnd)) return 'N/A';

//   const today = new Date();

//   // Full timeline should go to the furthest end date (planned or actual)
//   const finalEnd = maxDate([plannedEnd || start, actualEnd || start]);
//   const totalDays = differenceInCalendarDays(finalEnd, start) + 1;

//   // Dates for full timeline
//   const dates = Array.from({ length: totalDays }, (_, i) => addDays(start, i));

//   // Cap the fill to today's date if end date is in the future
//   const isInPlanned = (date) =>
//     plannedEnd && !isBefore(date, start) && !isAfter(date, minDate([plannedEnd, today]));

//   const isInActual = (date) =>
//     actualEnd && !isBefore(date, start) && !isAfter(date, minDate([actualEnd, today]));

//   return (
//     <Box sx={{ overflowX: 'auto', whiteSpace: 'nowrap', p: 1 }}>
//       {/* Date Header */}
//       <Box display="flex">
//         {dates.map((date, idx) => (
//           <Box
//             key={idx}
//             sx={{
//               minWidth: 40,
//               textAlign: 'center',
//               fontSize: '0.7rem',
//               color: 'gray',
//               borderBottom: '1px solid #ccc',
//             }}
//           >
//             {format(date, 'MMM d')}
//           </Box>
//         ))}
//       </Box>

//       {/* Planned Row */}
//       <Box display="flex" mt={0.5}>
//         {dates.map((date, idx) => (
//           <Box
//             key={idx}
//             sx={{
//               minWidth: 40,
//               height: 10,
//               backgroundColor: isInPlanned(date) ? '#1976d2' : 'transparent',
//               borderRadius: 2,
//             }}
//           />
//         ))}
//       </Box>

//       {/* Actual Row */}
//       <Box display="flex" mt={0.5}>
//         {dates.map((date, idx) => (
//           <Box
//             key={idx}
//             sx={{
//               minWidth: 40,
//               height: 10,
//               backgroundColor: isInActual(date) ? '#2e7d32' : 'transparent',
//               borderRadius: 2,
//             }}
//           />
//         ))}
//       </Box>

//       {/* Labels */}
//       <Box mt={1}>
//         <Typography variant="caption" sx={{ color: '#1976d2' }}>
//           ■ Planned
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#2e7d32', ml: 2 }}>
//           ■ Actual
//         </Typography>
//       </Box>
//     </Box>
//   );
// };

// export default TimelineBar;

// import React from 'react';
// import { parseISO, format, differenceInCalendarDays, addDays } from 'date-fns';
// import { Box, Typography } from '@mui/material';

// const TimelineBar = ({ task, projectStartDate, projectEndDate }) => {
//   const projectStart = parseISO(projectStartDate);
//   const projectEnd = parseISO(projectEndDate);

//   const startDate = parseISO(task.start_date);
//   const plannedEnd = parseISO(task.end_date);
//   const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : plannedEnd;

//   const totalDays = differenceInCalendarDays(projectEnd, projectStart) + 1;
//   const offsetDays = differenceInCalendarDays(startDate, projectStart);
//   const plannedDuration = differenceInCalendarDays(plannedEnd, startDate) + 1;
//   const actualDuration = differenceInCalendarDays(actualEnd, startDate) + 1;

//   const dayWidth = 32; // Width of each date column (can be adjusted)

//   return (
//     <Box sx={{ overflowX: 'auto', whiteSpace: 'nowrap', p: 2 }}>
//       {/* Date Headers */}
//       <Box display="flex">
//         {Array.from({ length: totalDays }).map((_, i) => {
//           const date = addDays(projectStart, i);
//           return (
//             <Box
//               key={i}
//               sx={{
//                 minWidth: dayWidth,
//                 textAlign: 'center',
//                 fontSize: '0.7rem',
//                 color: 'gray',
//                 borderBottom: '1px solid #ccc',
//               }}
//             >
//               {format(date, 'MMM d')}
//             </Box>
//           );
//         })}
//       </Box>

//       {/* Planned Bar */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 12, mt: 1 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: plannedDuration * dayWidth,
//             height: 6,
//             backgroundColor: '#1976d2',
//             borderRadius: 2,
//           }}
//         />
//       </Box>

//       {/* Actual Bar */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 12, mt: 0.5 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: actualDuration * dayWidth,
//             height: 6,
//             backgroundColor: '#2e7d32',
//             borderRadius: 2,
//           }}
//         />
//       </Box>

//       {/* Legend */}
//       <Box mt={1} display="flex" alignItems="center">
//         <Typography variant="caption" sx={{ color: '#1976d2' }}>
//           ■ Planned
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#2e7d32', ml: 2 }}>
//           ■ Actual
//         </Typography>
//       </Box>
//     </Box>
//   );
// };

// export default TimelineBar;


/////// progree bar as per currentdate 

// import React from 'react';
// import { parseISO, format, differenceInCalendarDays, addDays, isValid } from 'date-fns';
// import { Box, Typography } from '@mui/material';

// const TimelineBar = ({ task, projectStartDate, projectEndDate }) => {
//   const projectStart = parseISO(projectStartDate);
//   const projectEnd = parseISO(projectEndDate);

//   const startDate = parseISO(task.start_date);
//   const plannedEnd = parseISO(task.end_date);
//   const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : plannedEnd;

//   if (![projectStart, projectEnd, startDate, plannedEnd, actualEnd].every(isValid)) {
//     return <Typography color="error">Invalid date(s) provided</Typography>;
//   }

//   const today = new Date();

//   const totalDays = differenceInCalendarDays(projectEnd, projectStart) + 1;
//   const offsetDays = Math.max(differenceInCalendarDays(startDate, projectStart), 0);
//   const plannedDuration = Math.max(differenceInCalendarDays(plannedEnd, startDate) + 1, 0);
//   const actualDuration = Math.max(differenceInCalendarDays(actualEnd, startDate) + 1, 0);

//   const dayWidth = 32;

//   // Calculate progress width based on current date
//   const daysFromStart = differenceInCalendarDays(today, startDate);
//   const effectiveProgressDays = Math.min(plannedDuration, Math.max(daysFromStart, 0));
//   const progressWidth = effectiveProgressDays * dayWidth;

//   return (
//     <Box sx={{ overflowX: 'auto', whiteSpace: 'nowrap', p: 2 }}>
//       {/* Date Headers */}
//       <Box display="flex" sx={{ borderBottom: '1px solid #ccc' }}>
//         {Array.from({ length: totalDays }).map((_, i) => {
//           const date = addDays(projectStart, i);
//           return (
//             <Box
//               key={i}
//               sx={{
//                 minWidth: dayWidth,
//                 textAlign: 'center',
//                 fontSize: '0.7rem',
//                 color: 'gray',
//                 borderRight: '1px dashed #eee',
//               }}
//             >
//               {format(date, 'MMM d')}
//             </Box>
//           );
//         })}
//       </Box>

//       {/* Planned Bar (faded blue) */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 1 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: plannedDuration * dayWidth,
//             height: 6,
//             borderRadius: 2,
//             background: 'linear-gradient(to right, rgba(33, 150, 243, 0.3), rgba(100, 181, 246, 0.3))',
//           }}
//         />
//         {/* Progress based on current date */}
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: progressWidth,
//             height: 6,
//             borderRadius: 2,
//             background: 'linear-gradient(to right, #ab47bc, #ce93d8)',
//             opacity: 0.9,
//           }}
//         />
//       </Box>

//       {/* Actual Bar */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 0.5 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: actualDuration * dayWidth,
//             height: 6,
//             borderRadius: 2,
//             background: 'linear-gradient(to right, #4caf50, #81c784)',
//           }}
//         />
//       </Box>

//       {/* Task name */}
//       <Box mt={1}>
//         <Typography variant="subtitle2" sx={{ fontSize: '0.75rem' }}>
//           {task.task_name}
//         </Typography>
//       </Box>

//       {/* Legend */}
//       <Box mt={1} display="flex" alignItems="center" gap={2}>
//         <Typography variant="caption" sx={{ color: 'rgba(33,150,243,0.6)' }}>
//           ■ Planned
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#ab47bc' }}>
//           ■ Progress (till today)
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#4caf50' }}>
//           ■ Actual
//         </Typography>
//       </Box>
//     </Box>
//   );
// };

// export default TimelineBar;


///// progress bar with completion %

// import React from 'react';
// import { parseISO, format, differenceInCalendarDays, addDays, isValid } from 'date-fns';
// import { Box, Typography } from '@mui/material';

// const TimelineBar = ({ task, projectStartDate, projectEndDate }) => {
//   const projectStart = parseISO(projectStartDate);
//   const projectEnd = parseISO(projectEndDate);

//   const startDate = parseISO(task.start_date);
//   const plannedEnd = parseISO(task.end_date);
//   const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : plannedEnd;

//   if (![projectStart, projectEnd, startDate, plannedEnd, actualEnd].every(isValid)) {
//     return <Typography color="error">Invalid date(s) provided</Typography>;
//   }

//   const totalDays = differenceInCalendarDays(projectEnd, projectStart) + 1;
//   const offsetDays = Math.max(differenceInCalendarDays(startDate, projectStart), 0);
//   const plannedDuration = Math.max(differenceInCalendarDays(plannedEnd, startDate) + 1, 0);
//   const actualDuration = Math.max(differenceInCalendarDays(actualEnd, startDate) + 1, 0);

//   const dayWidth = 32;

//   return (
//     <Box sx={{ overflowX: 'auto', whiteSpace: 'nowrap', p: 2 }}>
//       {/* Date Headers */}
//       <Box display="flex" sx={{ borderBottom: '1px solid #ccc' }}>
//         {Array.from({ length: totalDays }).map((_, i) => {
//           const date = addDays(projectStart, i);
//           return (
//             <Box
//               key={i}
//               sx={{
//                 minWidth: dayWidth,
//                 textAlign: 'center',
//                 fontSize: '0.7rem',
//                 color: 'gray',
//                 borderRight: '1px dashed #eee',
//               }}
//             >
//               {format(date, 'MMM d')}
//             </Box>
//           );
//         })}
//       </Box>

//       {/* Planned Bar (faded blue gradient) */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 1 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: plannedDuration * dayWidth,
//             height: 6,
//             borderRadius: 2,
//             background: 'linear-gradient(to right, rgba(33, 150, 243, 0.3), rgba(100, 181, 246, 0.3))',
//           }}
//         />
//         {/* Progress Bar (solid purple gradient) */}
//         {task.completion_percent > 0 && (
//           <Box
//             sx={{
//               position: 'absolute',
//               left: offsetDays * dayWidth,
//               width: (task.completion_percent / 100) * (plannedDuration * dayWidth),
//               height: 6,
//               borderRadius: 2,
//               background: 'linear-gradient(to right, #ab47bc, #ce93d8)',
//               opacity: 0.9,
//             }}
//           />
//         )}
//       </Box>

//       {/* Actual Bar (green gradient) */}
//       <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 0.5 }}>
//         <Box
//           sx={{
//             position: 'absolute',
//             left: offsetDays * dayWidth,
//             width: actualDuration * dayWidth,
//             height: 6,
//             borderRadius: 2,
//             background: 'linear-gradient(to right, #4caf50, #81c784)',
//           }}
//         />
//       </Box>

//       {/* Task name */}
//       <Box mt={1}>
//         <Typography variant="subtitle2" sx={{ fontSize: '0.75rem' }}>
//           {task.task_name}
//         </Typography>
//       </Box>

//       {/* Legend */}
//       <Box mt={1} display="flex" alignItems="center" gap={2}>
//         <Typography variant="caption" sx={{ color: 'rgba(33,150,243,0.6)' }}>
//           ■ Planned
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#ab47bc' }}>
//           ■ Progress
//         </Typography>
//         <Typography variant="caption" sx={{ color: '#4caf50' }}>
//           ■ Actual
//         </Typography>
//       </Box>
//     </Box>
//   );
// };

// export default TimelineBar;

import React from 'react';
import { parseISO, format, differenceInCalendarDays, addDays, isValid } from 'date-fns';
import { Box, Typography } from '@mui/material';

const TimelineBar = ({ task, projectStartDate, projectEndDate }) => {
  const projectStart = parseISO(projectStartDate);
  const projectEnd = parseISO(projectEndDate);

  const startDate = parseISO(task.start_date);
  const plannedEnd = parseISO(task.end_date);
  const actualEnd = task.actual_end_date ? parseISO(task.actual_end_date) : plannedEnd;

  if (![projectStart, projectEnd, startDate, plannedEnd, actualEnd].every(isValid)) {
    return <Typography color="error">Invalid date(s) provided</Typography>;
  }

  const totalDays = differenceInCalendarDays(projectEnd, projectStart) + 1;
  const offsetDays = Math.max(differenceInCalendarDays(startDate, projectStart), 0);
  const plannedDuration = Math.max(differenceInCalendarDays(plannedEnd, startDate) + 1, 0);
  const actualDuration = Math.max(differenceInCalendarDays(actualEnd, startDate) + 1, 0);

  const dayWidth = 42;
  const today = new Date();

  const daysFromStart = differenceInCalendarDays(today, startDate);
  const effectiveProgressDays = Math.min(plannedDuration, Math.max(daysFromStart, 0));
  // const effectiveProgressDays = Math.min(actualDuration, Math.max(daysFromStart, 0));
  const progressWidth = effectiveProgressDays * dayWidth;

  return (
    <Box sx={{ overflowX: 'auto', whiteSpace: 'nowrap', p: 2 }}>
      {/* Date Headers */}
      <Box display="flex" sx={{ borderBottom: '1px solid #ccc' }}>
        {Array.from({ length: totalDays }).map((_, i) => {
          const date = addDays(projectStart, i);
          return (
            <Box
              key={i}
              sx={{
                minWidth: dayWidth,
                textAlign: 'center',
                fontSize: '0.7rem',
                color: 'gray',
                borderRight: '1px dashed #eee',
              }}
            >
              {format(date, 'MMM d')}
            </Box>
          );
        })}
      </Box>

      {/* Planned Bar (light blue) with progress */}
      <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 1 }}>
        {/* Planned Duration */}
        <Box
          sx={{
            position: 'absolute',
            left: offsetDays * dayWidth,
            width: plannedDuration * dayWidth,
            height: 6,
            borderRadius: 2,
            background:
              'linear-gradient(to right, rgba(33, 150, 243, 0.3), rgba(100, 181, 246, 0.3))',
          }}
        />
        {/* Planned Progress */}
        {/* {task.completion_percent > 0 && (
          <Box
            sx={{
              position: 'absolute',
              left: offsetDays * dayWidth,
              width: (task.completion_percent / 100) * (plannedDuration * dayWidth),
              // width: actualDuration * dayWidth,
              height: 6,
              borderRadius: 2,
              background: 'linear-gradient(to right, #ab47bc, #ce93d8)',
              opacity: 0.9,
            }}
          />
        )} */}
        <Box
          sx={{
            position: 'absolute',
            left: offsetDays * dayWidth,
            width: progressWidth,
            height: 6,
            borderRadius: 2,
            // background: 'linear-gradient(to right, #ab47bc, #ce93d8)',
            background: 'linear-gradient(to right, rgba(13, 71, 161, 0.4), rgba(8, 60, 140, 0.4))',
            opacity: 0.9,
          }}
        />
      </Box>

      {/* Actual Bar (green) with progress */}
      <Box sx={{ display: 'flex', position: 'relative', height: 16, mt: 0.5 }}>
        {/* Actual Duration */}
        <Box
          sx={{
            position: 'absolute',
            left: offsetDays * dayWidth,
            width: actualDuration * dayWidth,
            // width: (task.completion_percent / 100) * (actualDuration * dayWidth),
            height: 6,
            borderRadius: 2,
            // background: 'linear-gradient(to right, #4caf50, #81c784)',
            background: 'linear-gradient(to right, rgba(76, 175, 80, 0.3), rgba(129, 199, 132, 0.3))',
            opacity: 0.9,
          }}
        />
        {/* Actual Progress */}
        {task.completion_percent > 0 && (
          <Box
            sx={{
              position: 'absolute',
              left: offsetDays * dayWidth,
              width: (task.completion_percent / 100) * (actualDuration * dayWidth),
              height: 6,
              borderRadius: 2,
              // background: 'linear-gradient(to right, #ab47bc, #ce93d8)',
              background: 'linear-gradient(to right, rgba(0, 100, 0, 0.4), rgba(0, 77, 0, 0.4))',
              opacity: 0.9,
            }}
          />
        )}
      </Box>

      {/* Task Name */}
      <Box mt={1}>
        <Typography variant="subtitle2" sx={{ fontSize: '0.75rem' }}>
          {task.task_name}
        </Typography>
      </Box>

      {/* Legend */}
      <Box mt={1} display="flex" alignItems="center" gap={2}>
        <Typography variant="caption" sx={{ color: '#B6DCFB' }}>
          ■ Planned
        </Typography>
        <Typography variant="caption" sx={{ color: '#75A1D3' }}>
          ■ Progress (Planned)
        </Typography>
        <Typography variant="caption" sx={{ color: '#C6E5D6' }}>
          ■ Actual
        </Typography>
        <Typography variant="caption" sx={{ color: '#7AAF84' }}>
          ■ Progress (Actual)
        </Typography>
      </Box>

    </Box>
  );
};

export default TimelineBar;







