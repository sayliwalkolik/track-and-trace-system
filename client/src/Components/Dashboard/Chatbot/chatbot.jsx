// // ChatbotWidget.jsx
// import React, { useState } from "react";
// import { chatBot } from "../../../Services/MSP/msp.service";

// // MUI imports
// import {
//   Box,
//   Paper,
//   TextField,
//   IconButton,
//   Typography,
//   Avatar,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";
// import SendIcon from "@mui/icons-material/Send";
// import ChatIcon from "@mui/icons-material/Chat";
// import CloseIcon from "@mui/icons-material/Close";

// export default function ChatbotWidget() {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input };
//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");
//     const res = await chatBot(userMessage);
//     setMessages((prev) => [...prev, { sender: "bot", text: res.result }]);
//   };

//   return (
//     <>
//       {/* Floating Chat Button */}
//       {!open && (
//         <IconButton
//           onClick={() => setOpen(true)}
//           sx={{
//             position: "fixed",
//             bottom: 16,
//             right: 16,
//             bgcolor: "primary.main",
//             color: "white",
//             "&:hover": { bgcolor: "primary.dark" },
//           }}
//         >
//           <ChatIcon fontSize="large" />
//         </IconButton>
//       )}

//       {/* Chat Dialog */}
//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         fullWidth
//         maxWidth="xs"
//         PaperProps={{ sx: { borderRadius: 3, overflow: "hidden" } }}
//       >
//         <DialogTitle
//           sx={{
//             bgcolor: "primary.main",
//             color: "white",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           Chatbot
//           <IconButton onClick={() => setOpen(false)} sx={{ color: "white" }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent dividers sx={{ height: 400, overflowY: "auto" }}>
//           {messages.map((msg, i) => (
//             <Box
//               key={i}
//               display="flex"
//               justifyContent={msg.sender === "user" ? "flex-end" : "flex-start"}
//               mb={2}
//             >
//               {msg.sender === "bot" && (
//                 <Avatar sx={{ bgcolor: "secondary.main", mr: 1 }}>🤖</Avatar>
//               )}
//               <Paper
//                 sx={{
//                   p: 1.5,
//                   borderRadius: 3,
//                   bgcolor: msg.sender === "user" ? "primary.light" : "grey.200",
//                   maxWidth: "70%",
//                 }}
//               >
//                 <Typography variant="body2">{msg.text}</Typography>
//               </Paper>
//               {msg.sender === "user" && (
//                 <Avatar sx={{ bgcolor: "primary.main", ml: 1 }}>🧑</Avatar>
//               )}
//             </Box>
//           ))}
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <TextField
//             fullWidth
//             variant="outlined"
//             size="small"
//             placeholder="Type your message..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           />
//           <IconButton
//             color="primary"
//             onClick={sendMessage}
//             disabled={!input.trim()}
//           >
//             <SendIcon />
//           </IconButton>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// }

// ChatbotWidget.jsx
import React, { useState } from "react";
import { chatBot } from "../../../Services/MSP/msp.service";
import {
    Box,
    Paper,
    TextField,
    IconButton,
    Typography,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress,
    Fade,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";

export default function ChatbotWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { sender: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const res = await chatBot(userMessage);
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: res.result || "⚠️ Error retrieving response." },
            ]);
        } catch (err) {
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "⚠️ Sorry, something went wrong." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Floating Chat Button with pulse effect */}
            {!open && (
                <IconButton
                    onClick={() => setOpen(true)}
                    sx={{
                        position: "fixed",
                        bottom: 20,
                        right: 20,
                        bgcolor: "primary.main",
                        color: "white",
                        boxShadow: 4,
                        "&:hover": { bgcolor: "primary.dark" },
                        animation: "pulse 2s infinite",
                        "@keyframes pulse": {
                            "0%": { transform: "scale(1)" },
                            "50%": { transform: "scale(1.1)" },
                            "100%": { transform: "scale(1)" },
                        },
                    }}
                >
                    <ChatIcon fontSize="large" />
                </IconButton>
            )}

            {/* Chat Dialog */}
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="xs"
                // PaperProps={{
                //   sx: {
                //     borderRadius: 3,
                //     overflow: "hidden",
                //     boxShadow: 8,
                //     bgcolor: "#f7f9fc",
                //   },
                // }}
                PaperProps={{
                    sx: {
                        position: "fixed",
                        right: 20,
                        bottom: 20,
                        m: 0,
                        height: 500,
                        width: 400,
                        borderRadius: 3,
                        overflow: "hidden",
                        boxShadow: 8,
                        bgcolor: "#f7f9fc",
                    },
                }}
                BackdropProps={{ style: { backgroundColor: "transparent" } }} // optional
            >
                <DialogTitle
                    sx={{
                        bgcolor: "linear-gradient(90deg, #9847F3, #42a5f5)",
                        // color: "white",
                        fontWeight: "bold",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        p: 2,
                    }}
                >
                    🤖 Smart Vendor Chatbot
                    <IconButton onClick={() => setOpen(false)} sx={{ color: "inherit" }}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent
                    dividers
                    sx={{
                        height: 420,
                        overflowY: "auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        p: 2,
                        backgroundImage: "linear-gradient(to bottom, #f0f4f8, #BDBDBD)",
                    }}
                >
                    {messages.map((msg, i) => (
                        <Fade in key={i} timeout={500}>
                            <Box
                                display="flex"
                                justifyContent={msg.sender === "user" ? "flex-end" : "flex-start"}
                            >
                                {msg.sender === "bot" && (
                                    <Avatar sx={{ bgcolor: "secondary.main", mr: 1 }}>🤖</Avatar>
                                )}
                                <Paper
                                    elevation={3}
                                    sx={{
                                        px: 2,
                                        py: 1.2,
                                        borderRadius: 4,
                                        bgcolor:
                                            msg.sender === "user"
                                                ? "linear-gradient(135deg, #1976d2, #42a5f5)"
                                                : "grey.200",
                                        color: msg.sender === "user" ? "blue" : "black",
                                        maxWidth: "75%",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    {msg.text}
                                </Paper>
                                {msg.sender === "user" && (
                                    <Avatar sx={{ bgcolor: "primary.main", ml: 1 }}>🧑</Avatar>
                                )}
                            </Box>
                        </Fade>
                    ))}

                    {/* Bot typing indicator */}
                    {loading && (
                        <Box display="flex" alignItems="center" gap={1}>
                            <Avatar sx={{ bgcolor: "secondary.main" }}>🤖</Avatar>
                            <Typography
                                variant="body2"
                                sx={{ fontStyle: "italic", color: "grey.600" }}
                            >
                                Bot is typing...
                            </Typography>
                            <CircularProgress size={16} sx={{ color: "grey.500" }} />
                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 2, bgcolor: "#fafafa" }}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        size="small"
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        sx={{ borderRadius: 2, bgcolor: "white" }}
                    />
                    <IconButton
                        color="primary"
                        onClick={sendMessage}
                        disabled={!input.trim() || loading}
                    >
                        <SendIcon />
                    </IconButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
