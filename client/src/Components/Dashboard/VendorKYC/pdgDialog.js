import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  IconButton,
  Divider,
  Box,
} from "@mui/material";
import * as XLSX from "xlsx";
import ClearIcon from "@mui/icons-material/Clear";
import PrintIcon from "@mui/icons-material/Print";
import {
  RiFileDownloadFill,
  RiFileExcel2Fill,
  RiImageFill,
  RiFilePdf2Fill,
  RiFileWord2Fill,
  RiFilePpt2Fill,
} from "react-icons/ri";
import { PiFileTxtFill } from "react-icons/pi";
import { renderAsync } from "docx-preview"; // ✅ for DOCX preview

// ------------------- Document Viewer Dialog -------------------
const DocumentViewerDialog = ({
  open,
  onClose,
  fileUrl,
  fileType,
  fileName,
}) => {
  const dialogContentRef = React.useRef(null);
  const [docxContainer, setDocxContainer] = useState(null);

  useEffect(() => {
    if (fileType === "word" && fileUrl && docxContainer) {
      fetch(fileUrl)
        .then((res) => res.arrayBuffer())
        .then((buffer) => {
          renderAsync(buffer, docxContainer);
        })
        .catch((err) => console.error("Error rendering DOCX:", err));
    }
  }, [fileUrl, fileType, docxContainer]);

  useEffect(() => {
    return () => {
      if (fileUrl && fileType !== "text" && fileType !== "excel") {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [fileUrl, fileType]);

  const renderDocument = () => {
    switch (fileType) {
      case "pdf":
        return (
          <iframe
            src={fileUrl}
            width="100%"
            height="500px"
            title="PDF Viewer"
            style={{ border: "none" }}
          />
        );
      case "image":
        return (
          <img
            src={fileUrl}
            alt="Document"
            style={{ width: "100%", maxHeight: "500px", objectFit: "contain" }}
          />
        );
      case "text":
      case "json":
      case "csv":
        return (
          <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
            {fileUrl}
          </pre>
        );
      case "excel":
        return (
          <div
            dangerouslySetInnerHTML={{ __html: fileUrl }}
            style={{
              overflow: "auto",
              maxHeight: "500px",
              border: "1px solid #ccc",
              padding: "8px",
            }}
          />
        );
      case "word":
        return (
          <div
            ref={(el) => setDocxContainer(el)}
            style={{
              maxHeight: "500px",
              overflow: "auto",
              border: "1px solid #ccc",
              padding: "8px",
              background: "#fff",
            }}
          />
        );
      case "ppt":
        return (
          <iframe
            src={fileUrl}
            width="100%"
            height="500px"
            title="PPT Viewer"
            style={{ border: "none" }}
          />
        );
      default:
        return <div>Unsupported file type</div>;
    }
  };

  const handlePrint = () => {
    if (dialogContentRef.current) {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        const content = dialogContentRef.current.innerHTML;
        printWindow.document.open();
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Print Document</title>
            <style>
              @media print {
                body { margin: 0; padding: 10px; font-family: Arial, sans-serif; }
                iframe, img, pre, div {
                  width: 100%;
                  max-width: 100%;
                  max-height: 100%;
                  border: none;
                  object-fit: contain;
                }
                * { page-break-inside: avoid; }
              }
            </style>
          </head>
          <body>${content}</body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      }
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "rebeccapurple",
        }}
      >
        <Typography variant="h6" color="white">
          {fileName}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <a
            href={fileUrl}
            download={fileName}
            style={{ fontSize: 24, marginTop: "6px", color: "white" }}
          >
            <RiFileDownloadFill />
          </a>
          <IconButton style={{ color: "white" }} onClick={handlePrint}>
            <PrintIcon />
          </IconButton>
          <IconButton color="error" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <Divider />
      <DialogContent ref={dialogContentRef}>{renderDocument()}</DialogContent>
      <DialogActions></DialogActions>
    </Dialog>
  );
};

// ------------------- File Display Component -------------------
const FileDisplayComponent = ({ materialInfo }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedFileUrl, setSelectedFileUrl] = useState("");
  const [fileType, setFileType] = useState("");
  const [fileName, setFileName] = useState("");

  const handleOpenDialog = (fileUrl, type, fileName) => {
    setSelectedFileUrl(fileUrl);
    setFileType(type);
    setFileName(fileName);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedFileUrl("");
    setFileType("");
  };

  const parseBase64String = (base64String) => {
    try {
      const [metaData, base64Data] = base64String.split("base64,");
      const metaParts = metaData.split(";");
      const fileType = metaParts[0].split(":")[1];
      const fileName = metaParts[1]?.split(":")[1] || "file";
      return { fileType, fileName, base64String: base64Data };
    } catch (error) {
      console.error("Error parsing Base64 string:", error);
      return null;
    }
  };

  const parts =
    typeof materialInfo?.vendor_docs === "string"
      ? materialInfo.vendor_docs.split(";;")
      : [];
  const partsObj = parts.map(parseBase64String).filter(Boolean);

  const renderFileLink = (file, index) => {
    if (!file) return null;
    let fileUrl = "";
    let type = "";

    const byteArray = new Uint8Array(
      Array.from(atob(file.base64String)).map((char) => char.charCodeAt(0))
    );

    if (file.fileType === "application/pdf") {
      fileUrl = URL.createObjectURL(
        new Blob([byteArray], { type: file.fileType })
      );
      type = "pdf";
    } else if (file.fileType.startsWith("image/")) {
      fileUrl = URL.createObjectURL(
        new Blob([byteArray], { type: file.fileType })
      );
      type = "image";
    } else if (
      file.fileType === "text/plain" ||
      file.fileType === "application/json" ||
      file.fileType === "text/csv"
    ) {
      fileUrl = atob(file.base64String);
      type = file.fileType.includes("json")
        ? "json"
        : file.fileType.includes("csv")
        ? "csv"
        : "text";
    } else if (file.fileType.includes("spreadsheetml")) {
      const workbook = XLSX.read(byteArray, { type: "array" });
      const html = XLSX.utils.sheet_to_html(
        workbook.Sheets[workbook.SheetNames[0]]
      );
      fileUrl = html;
      type = "excel";
    } else if (
      file.fileType.includes("msword") ||
      file.fileType.includes("wordprocessingml")
    ) {
      fileUrl = URL.createObjectURL(
        new Blob([byteArray], { type: file.fileType })
      );
      type = "word"; // ✅ DOCX preview supported
    } else if (
      file.fileType === "application/vnd.ms-powerpoint" ||
      file.fileType ===
        "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    ) {
      fileUrl = URL.createObjectURL(
        new Blob([byteArray], { type: file.fileType })
      );
      type = "ppt";
    }

    return (
      <a
        key={index}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          if (fileUrl) {
            handleOpenDialog(fileUrl, type, file.fileName);
          }
        }}
        style={{
          textDecoration: "none",
          color: "#007bff",
          fontSize: "40px",
          marginRight: "10px",
        }}
      >
        {type === "pdf" ? (
          <RiFilePdf2Fill  style={{ color : 'darkred'}}/>
        ) : type === "excel" ? (
          <RiFileExcel2Fill style={{ color : 'green'}}/>
        ) : type === "text" || type === "json" || type === "csv" ? (
          <PiFileTxtFill />
        ) : type === "word" ? (
          <RiFileWord2Fill style={{ color : 'blue'}}/>
        ) : type === "ppt" ? (
          <RiFilePpt2Fill style={{ color: "orangered" }} />
        ) : (
          <RiImageFill style={{ color : 'gray'}}/>
        )}
      </a>
    );
  };

  return (
    <div>
      {partsObj.length > 0 ? (
        partsObj.map(renderFileLink)
      ) : (
        <div>No files available</div>
      )}
      <DocumentViewerDialog
        open={openDialog}
        onClose={handleCloseDialog}
        fileUrl={selectedFileUrl}
        fileType={fileType}
        fileName={fileName}
      />
    </div>
  );
};

export default FileDisplayComponent;
