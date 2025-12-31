// import React, { useEffect, useState } from "react";
// import {
//   Button,
//   Card,
//   CardContent,
//   Typography,
//   Link,
//   CircularProgress,
//   Box,
//   List,
//   ListItem,
//   ListItemText,
//   Divider,
//   Paper,
//   TextField
// } from "@mui/material";
// import VideoCallIcon from "@mui/icons-material/VideoCall";
// import { createMeeting, getMeetings } from "../../Services/Conference/conference.service";

// export default function CreateMeeting() {
//   const [meeting, setMeeting] = useState(null);
//   const [meetings, setAllMeetings] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [participantEmail, setParticipantEmail] = useState("");

//   const handleCreateMeeting = async () => {
//     if (!participantEmail.trim()) {
//       alert("Please enter the participant's email.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const meetingConfig = {
//         topic: `Meeting with ${participantEmail}`,
//         start_time: new Date().toISOString(),
//         duration: 30,
//         user_email: participantEmail // Pass to backend to create meeting under that user
//       };

//       const res = await createMeeting(meetingConfig);
//       setMeeting(res);
//       setAllMeetings((prev) => [res, ...prev]);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchMeetings = async () => {
//     try {
//       const resp = await getMeetings();
//       console.log(resp.meetings);

//       setAllMeetings(resp?.meetings || resp || []);
//     } catch (error) {
//       console.error(error);
//       setAllMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchMeetings();
//   }, []);

//   return (
//     <Box sx={{ p: 4 }}>
//       {/* Participant Email Field */}
//       <Box display="flex" gap={2} mb={3}>
//         <TextField
//           label="Participant Email"
//           value={participantEmail}
//           onChange={(e) => setParticipantEmail(e.target.value)}
//           fullWidth
//         />
//         <Button
//           variant="contained"
//           startIcon={<VideoCallIcon />}
//           onClick={handleCreateMeeting}
//           disabled={loading}
//           sx={{ borderRadius: 2, px: 3, whiteSpace: "nowrap" }}
//         >
//           {loading ? (
//             <CircularProgress size={24} sx={{ color: "white" }} />
//           ) : (
//             "Create Meeting"
//           )}
//         </Button>
//       </Box>

//       {/* Meetings List */}
//       <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 4 }}>
//         <Typography variant="h6" gutterBottom>
//           Scheduled Meetings
//         </Typography>
//         <Divider sx={{ mb: 2 }} />

//         {meetings.length === 0 ? (
//           <Typography color="text.secondary">No meetings found.</Typography>
//         ) : (
//           <List>
//             {meetings.map((meeting) => (
//               <React.Fragment key={meeting.id}>
//                 <ListItem
//                   secondaryAction={
//                     <Link
//                       href={meeting.join_url}
//                       target="_blank"
//                       rel="noreferrer"
//                       underline="hover"
//                     >
//                       Join
//                     </Link>
//                   }
//                 >
//                   <ListItemText
//                     primary={meeting.topic}
//                     secondary={new Date(meeting.start_time).toLocaleString()}

//                   />   <ListItemText
//                     primary={meeting.duration}
//                     secondary={new Date(meeting.start_time).toLocaleString()}

//                   />
//                 </ListItem>
//                 <Divider component="li" />
//               </React.Fragment>
//             ))}
//           </List>
//         )}
//       </Paper>

//       {/* Newly Created Meeting Card */}
//       {meeting && (
//         <Card sx={{ maxWidth: 500, mx: "auto", borderRadius: 3, boxShadow: 4 }}>
//           <CardContent>
//             <Typography variant="h6" gutterBottom>
//               {meeting.topic}
//             </Typography>
//             <Typography variant="body2" color="text.secondary" gutterBottom>
//               Duration: {meeting.duration} minutes
//             </Typography>
//             <Typography variant="body2" sx={{ mt: 1 }}>
//               <strong>Start URL (Host):</strong>{" "}
//               <Link href={meeting.start_url} target="_blank" underline="hover">
//                 Start Meeting
//               </Link>
//             </Typography>
//             <Typography variant="body2" sx={{ mt: 1 }}>
//               <strong>Join URL (Participant):</strong>{" "}
//               <Link href={meeting.join_url} target="_blank" underline="hover">
//                 Join Meeting
//               </Link>
//             </Typography>
//           </CardContent>
//         </Card>
//       )}
//     </Box>
//   );
// }


import React, { useState, useEffect } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    CircularProgress,
    Divider
} from "@mui/material";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import EventIcon from "@mui/icons-material/Event";
import {
    createMeeting,
    getMeetings
} from "../../Services/Conference/conference.service";
import ReactCalendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function CreateMeetingUI() {
    const [participantEmail, setParticipantEmail] = useState("");
    const [startTime, setStartTime] = useState(new Date());
    const [duration, setDuration] = useState(30);
    const [loading, setLoading] = useState(false);
    const [meeting, setMeeting] = useState(null);
    const [meetings, setMeetings] = useState([]);
    const [loadingMeetings, setLoadingMeetings] = useState(false);
    const [filteredMeetings,setFilteredMeetings] = useState(null);
    const [selectedDate,setSelectedDate] = useState(null);

    const fetchMeetings = async () => {
        setLoadingMeetings(true);
        try {
            const resp = await getMeetings();
            console.log(resp.meetings);

            setMeetings(resp.meetings || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingMeetings(false);
        }
    };

    useEffect(() => {
        fetchMeetings();
    }, [selectedDate]);

    const handleCreateMeeting = async () => {
        if (!participantEmail.trim()) {
            alert("Enter participant email");
            return;
        }
        setLoading(true);
        try {
            const res = await createMeeting({
                participantEmail,
                start_time: startTime.toISOString(),
                duration,
                topic: `Meeting With ${participantEmail}`
            });
            setMeeting(res);
            fetchMeetings(); // refresh meeting list
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        thinBorder: {
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
            backgroundColor: "rgba(255,255,255, 0.24)",
        },
    };

    return (
        <div>
            <Box sx={{ display: 'flex', gap: 1 }}>
                <Box sx={{ ...styles.thinBorder, p: 3, maxWidth: 600, margin: "auto", borderRadius: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Schedule a Zoom Meeting
                    </Typography>
                    <TextField
                        fullWidth
                        label="Participant Email"
                        value={participantEmail}
                        onChange={(e) => setParticipantEmail(e.target.value)}
                        sx={{ mb: 2 }}
                    />
                    <Typography variant="body2" sx={{ mb: 1 }}>Select Start Time:</Typography>
                    <DatePicker
                        selected={startTime}
                        onChange={(date) => setStartTime(date)}
                        showTimeSelect
                        timeFormat="HH:mm"
                        timeIntervals={15}
                        dateFormat="yyyy-MM-dd HH:mm"
                        className="date-picker"
                        customInput={<TextField fullWidth />}
                    />
                    <TextField
                        type="number"
                        fullWidth
                        label="Duration (minutes)"
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        sx={{ mt: 2, mb: 3 }}
                    />
                    <Button
                        fullWidth
                        variant="contained"
                        startIcon={<VideoCallIcon />}
                        onClick={handleCreateMeeting}
                        disabled={loading}
                        sx={{ borderRadius: 2, py: 1.2 }}
                    >
                        {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Create Meeting"}
                    </Button>
                </Box>

                <Box sx={{ ...styles.thinBorder, p: 3, maxWidth: 600, minWidth : 500, mx: "auto", borderRadius: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        All Meetings
                    </Typography>
                    <Divider />
                    {loadingMeetings ? (
                        <CircularProgress sx={{ margin : 'auto'}} />
                    ) : meetings.length === 0 ? (
                        <Typography>No meetings found</Typography>
                    ) : (
                        <Box sx={{ p: 2 }}>
                            {meetings?.map((m) => (
                                <Paper
                                    key={m.id}
                                    sx={{
                                        p: 2,
                                        mb: 2,
                                        background: "#f5faff",
                                        border: "1px solid #d0e3ff",
                                        borderRadius: 2,
                                    }}
                                >
                                    <Typography variant="subtitle1">
                                        <strong>{m.topic}</strong>
                                    </Typography>
                                    <Typography variant="body2">
                                        {new Date(m.start_time).toLocaleString()} — {m.duration} mins
                                    </Typography>
                                    <Typography sx={{ mt: 1 }}>
                                        <strong>Join Link:</strong>{" "}
                                        <a href={m.join_url} target="_blank" rel="noreferrer">
                                            {m.join_url}
                                        </a>
                                    </Typography>
                                     <Button variant="contained" size="small" href={m.join_url} target="_blank" rel="noreferrer">
                                        Join Meeting
                                    </Button>
                                </Paper>
                            ))}
                        </Box>
                    )}
                </Box>
                {/* <Box sx={{ ...styles.thinBorder, p: 3, maxWidth: 600, minWidth: 500, mx: "auto", borderRadius: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        All Meetings
                    </Typography>
                    <Divider sx={{ mb: 2 }} />

                    <ReactCalendar
                        tileClassName={({ date }) => {
                            const hasMeeting = meetings.some(
                                (m) => new Date(m.start_time).toDateString() === date.toDateString()
                            );
                            return hasMeeting ? "highlight-date" : null;
                        }}
                        onClickDay={(date) => {
                            setFilteredMeetings(null);
                            const selectedMeetings = meetings.filter(
                                (m) => new Date(m.start_time).toDateString() === date.toDateString()
                            );
                            setFilteredMeetings(selectedMeetings);
                        }}
                    />

                    <Box sx={{ p: 2 }}>
                        {loadingMeetings ? (
                            <CircularProgress sx={{ margin: 'auto' }} />
                        ) : meetings?.length === 0 ? (
                            <Typography>No meetings found</Typography>
                        ) : (
                            (filteredMeetings?.length === 0 ? meetings : filteredMeetings)?.map((m) => (
                                <Paper
                                    key={m.id}
                                    sx={{
                                        p: 2,
                                        mb: 2,
                                        background: "#f5faff",
                                        border: "1px solid #d0e3ff",
                                        borderRadius: 2
                                    }}
                                >
                                    <Typography variant="subtitle1">
                                        <strong>{m.topic}</strong>
                                    </Typography>
                                    <Typography variant="body2">
                                        {new Date(m.start_time).toLocaleString()} — {m.duration} mins
                                    </Typography>
                                    <Typography sx={{ mt: 1 }}>
                                        <strong>Join Link:</strong>{" "}
                                        <a href={m.join_url} target="_blank" rel="noreferrer">
                                            {m.join_url}
                                        </a>
                                    </Typography>
                                </Paper>
                            ))
                        )}
                    </Box>
                </Box> */}
            </Box>

            <Divider sx={{ my: 3 }} />
            {meeting && (
                <Box mt={3} p={2} sx={{ ...styles.thinBorder, p: 3, maxWidth: 600, mx: "auto", background: "#f5f5f5", borderRadius: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        Meeting Created:
                    </Typography>
                    <Typography><strong>Topic:</strong> {meeting.topic}</Typography>
                    <Typography><strong>Start:</strong> {new Date(meeting.start_time).toLocaleString()}</Typography>
                    <Typography><strong>Duration:</strong> {meeting.duration} mins</Typography>
                    <Typography sx={{ mt: 1 }}>
                        <strong>Join Link:</strong>{" "}
                        <a href={meeting.join_url} target="_blank" rel="noreferrer">
                            {meeting.join_url}
                        </a>
                    </Typography>
                </Box>
            )}

        </div>
    );
}

// import React, { useState, useEffect } from "react";
// import {
//     Box,
//     Button,
//     TextField,
//     Typography,
//     Paper,
//     CircularProgress,
//     Divider
// } from "@mui/material";
// import VideoCallIcon from "@mui/icons-material/VideoCall";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import ReactCalendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import {
//     createMeeting,
//     getMeetings
// } from "../../Services/Conference/conference.service";

// export default function CreateMeetingUI() {
//     const [participantEmail, setParticipantEmail] = useState("");
//     const [startTime, setStartTime] = useState(new Date());
//     const [duration, setDuration] = useState(30);
//     const [loading, setLoading] = useState(false);
//     const [meeting, setMeeting] = useState(null);
//     const [meetings, setMeetings] = useState([]);
//     const [filteredMeetings, setFilteredMeetings] = useState([]);
//     const [loadingMeetings, setLoadingMeetings] = useState(false);

//     // Fetch & sort meetings
//     const fetchMeetings = async () => {
//         setLoadingMeetings(true);
//         try {
//             const resp = await getMeetings();
//             const sorted = (resp.meetings || []).sort(
//                 (a, b) => new Date(a.start_time) - new Date(b.start_time)
//             );
//             setMeetings(sorted);
//             setFilteredMeetings(sorted); // default to all meetings
//         } catch (error) {
//             console.error(error);
//         } finally {
//             setLoadingMeetings(false);
//         }
//     };

//     useEffect(() => {
//         fetchMeetings();
//     }, []);

//     const handleCreateMeeting = async () => {
//         if (!participantEmail.trim()) {
//             alert("Enter participant email");
//             return;
//         }
//         setLoading(true);
//         try {
//             const res = await createMeeting({
//                 participantEmail,
//                 start_time: startTime.toISOString(),
//                 duration,
//                 topic: `Meeting With ${participantEmail}`
//             });
//             setMeeting(res);
//             await fetchMeetings(); // refresh meeting list
//         } catch (error) {
//             console.error(error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDateClick = (date) => {
//         const selectedMeetings = meetings.filter(
//             (m) => new Date(m.start_time).toDateString() === date.toDateString()
//         );
//         setFilteredMeetings(selectedMeetings.length > 0 ? selectedMeetings : []);
//     };

//     const [expanded, setExpanded] = useState(false);

//     const handleChange = (panel) => (event, isExpanded) => {
//         setExpanded(isExpanded ? panel : false);
//     };

//     const styles = {
//         thinBorder: {
//             border: "0.5px solid #E5E7EB",
//             boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//             backgroundColor: "rgba(255,255,255, 0.24)",
//         },
//     };

//     return (
//         <div>
//             <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent : 'center', }}>
//                 {/* Create Meeting Section */}
//                 <Box sx={{ ...styles.thinBorder, p: 3, borderRadius: 3, maxWidth: 500 }}>
//                     <Typography variant="h6" gutterBottom>
//                         Schedule a Zoom Meeting
//                     </Typography>
//                       <Divider sx={{ mb: 2 }} />

//                     <TextField
//                         fullWidth
//                         label="Participant Email"
//                         value={participantEmail}
//                         onChange={(e) => setParticipantEmail(e.target.value)}
//                         sx={{ mb: 2 }}
//                     />
//                     <Typography variant="body2" sx={{ mb: 1 }}>Select Start Time:</Typography>
//                     <DatePicker
//                         selected={startTime}
//                         onChange={(date) => setStartTime(date)}
//                         showTimeSelect
//                         timeFormat="HH:mm"
//                         timeIntervals={15}
//                         dateFormat="yyyy-MM-dd HH:mm"
//                         customInput={<TextField fullWidth />}
//                     />
//                     <TextField
//                         type="number"
//                         fullWidth
//                         label="Duration (minutes)"
//                         value={duration}
//                         onChange={(e) => setDuration(Number(e.target.value))}
//                         sx={{ mt: 2, mb: 3 }}
//                     />
//                     <Button
//                         fullWidth
//                         variant="contained"
//                         startIcon={<VideoCallIcon />}
//                         onClick={handleCreateMeeting}
//                         disabled={loading}
//                         sx={{ borderRadius: 2, py: 1.2 }}
//                     >
//                         {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Create Meeting"}
//                     </Button>
//                 </Box>

//                 <Box sx={{ ...styles.thinBorder, p: 3, flex: 1, borderRadius: 3, minWidth: 500, maxWidth: 600 }}>
//                     <Typography variant="h6" gutterBottom>
//                         All Meetings
//                     </Typography>
//                     <Divider sx={{ mb: 2 }} />

//                     {/* <ReactCalendar
//                         tileClassName={({ date }) => {
//                             const hasMeeting = meetings.some(
//                                 (m) => new Date(m.start_time).toDateString() === date.toDateString()
//                             );
//                             return hasMeeting ? "highlight-date" : null;
//                         }}
//                         onClickDay={handleDateClick}
//                     /> */}
//                     <Box sx={{ p: 2 }}>
//                         {loadingMeetings ? (
//                             <CircularProgress sx={{ display: 'block', margin: 'auto' }} />
//                         ) : filteredMeetings.length === 0 ? (
//                             <Typography>No meetings found</Typography>
//                         ) : (
//                             filteredMeetings.map((m) => (
//                                 <Paper
//                                     key={m.id}
//                                     sx={{
//                                         p: 2,
//                                         mb: 2,
//                                         background: "#f5faff",
//                                         border: "1px solid #d0e3ff",
//                                         borderRadius: 2
//                                     }}
//                                 >
//                                     <Typography variant="subtitle1">
//                                         <strong>{m.topic}</strong>
//                                     </Typography>
//                                     <Typography variant="body2">
//                                         {new Date(m.start_time).toLocaleString()} — {m.duration} mins
//                                     </Typography>
//                                     <Typography sx={{ mt: 1 }}>
//                                         <strong>Join Link:</strong>{" "}
//                                         <a href={m.join_url} target="_blank" rel="noreferrer">
//                                             {m.join_url}
//                                         </a>
//                                     </Typography>
//                                 </Paper>
//                             ))
//                         )}
//                     </Box>
//                 </Box>
//             </Box>

//             {/* Meeting Created Summary */}
//             {meeting && (
//                 <Box mt={3} p={2} sx={{ ...styles.thinBorder, maxWidth: 600, mx: "auto", background: "#f5f5f5", borderRadius: 2 }}>
//                     <Typography variant="subtitle1" gutterBottom>
//                         Meeting Created:
//                     </Typography>
//                     <Typography><strong>Topic:</strong> {meeting.topic}</Typography>
//                     <Typography><strong>Start:</strong> {new Date(meeting.start_time).toLocaleString()}</Typography>
//                     <Typography><strong>Duration:</strong> {meeting.duration} mins</Typography>
//                     <Typography sx={{ mt: 1 }}>
//                         <strong>Join Link:</strong>{" "}
//                         <a href={meeting.join_url} target="_blank" rel="noreferrer">
//                             {meeting.join_url}
//                         </a>
//                     </Typography>
//                 </Box>
//             )}
//         </div>
//     );
// }
