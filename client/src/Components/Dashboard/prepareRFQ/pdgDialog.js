import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Typography,
  IconButton,
  Divider,
  Box,
} from "@mui/material";
import * as XLSX from "xlsx";
import ClearIcon from '@mui/icons-material/Clear';
import ImageIcon from '@mui/icons-material/Image';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { PiFileXlsFill } from "react-icons/pi";
import { PiFileTxtFill } from "react-icons/pi";
import { BsFiletypeXlsx } from "react-icons/bs";
import { BsFillFilePdfFill } from "react-icons/bs";
import { BsImage } from "react-icons/bs";
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import PrintIcon from '@mui/icons-material/Print';
import { BsFileEarmarkPdfFill } from "react-icons/bs";
import { RiFileExcel2Fill } from "react-icons/ri";
import { RiImageFill } from "react-icons/ri";
import { RiFilePdf2Fill } from "react-icons/ri";
import { RiFileDownloadFill } from "react-icons/ri";

const DocumentViewerDialog = ({ open, onClose, fileUrl, fileType,fileName }) => {
  const dialogContentRef = React.useRef(null);

  useEffect(() => {
    return () => {
      if (fileUrl) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [fileUrl]);

  const renderDocument = () => {
    if (fileType === "pdf") {
      return (
        <iframe
          src={fileUrl}
          width="100%"
          height="500px"
          title="PDF Viewer"
          style={{ border: "none" }}
        />
      );
    } else if (fileType === "image") {
      return (
        <img
          src={fileUrl}
          alt="Document"
          style={{ width: "100%", maxHeight: "500px", objectFit: "contain" }}
        />
      );
    } else if (fileType === "text") {
      return (
        <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
          {fileUrl}
        </pre>
      );
    } else if (fileType === "excel") {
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
    } else {
      return <div>Unsupported file type</div>;
    }
  };

  // const handlePrint = () => {
  //   if (dialogContentRef.current) {
  //     const printWindow = window.open("", "_blank");
  //     if (printWindow) {
  //       const content = dialogContentRef.current.innerHTML;
  //       printWindow.document.open();
  //       printWindow.document.write(`
  //         <!DOCTYPE html>
  //         <html>
  //         <head>
  //           <title>Print Document</title>
  //           <style>
  //             body { margin: 0; padding: 0; font-family: Arial, sans-serif; }
  //             iframe, img, pre, div {
  //               width: 'auto';
  //               max-height: 'auto';
  //               border: none;
  //               object-fit: contain;
  //             }
  //           </style>
  //         </head>
  //         <body>${content}</body>
  //         </html>
  //       `);
  //       printWindow.document.close();
  //       printWindow.focus();
  //       printWindow.print();
  //       printWindow.close();
  //     }
  //   }
  // };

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
                body {
                  margin: 0;
                  padding: 10px;
                  font-family: Arial, sans-serif;
                  box-sizing: border-box;
                  -webkit-print-color-adjust: exact;
                  print-color-adjust: exact;
                }
                iframe, img, pre, div {
                  width: 100%;
                  max-width: 100%;
                  max-height: 100%;
                  border: none;
                  object-fit: contain;
                }
                * {
                  page-break-inside: avoid;
                }
              }
              body {
                margin: 0;
                padding: 0;
                font-family: Arial, sans-serif;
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
      <DialogTitle sx={{ display: "flex", justifyContent : 'space-between', backgroundColor : 'rebeccapurple' }}>
        <Typography variant="h6" color='white'>{fileName}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems : 'center', }}>
        <a href={fileUrl} download={fileName} style={{ fontSize : 24,marginTop : '6px', color : 'white'}}>
          <RiFileDownloadFill />
        </a>
        <IconButton style={{ color : 'white',}} onClick={handlePrint}>
          <PrintIcon />
        </IconButton>
        <IconButton color="error" onClick={onClose}>
          <ClearIcon />
        </IconButton>
        </Box>
      </DialogTitle>
      <Divider />
      <DialogContent ref={dialogContentRef}>{renderDocument()}</DialogContent>
      <DialogActions>
      
      </DialogActions>
    </Dialog>
  );
};

const FileDisplayComponent = ({ materialInfo }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedFileUrl, setSelectedFileUrl] = useState("");
  const [fileType, setFileType] = useState("");
  const [fileName, setFileName] = useState("");

  const handleOpenDialog = (fileUrl, type,fileName) => {
    setSelectedFileUrl(fileUrl);
    setFileType(type);
    setFileName(fileName)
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
      const fileName = metaParts[1].split(":")[1];

      const fileObject = {
        fileType: fileType,
        fileName: fileName,
        base64String: base64Data,
      };

      return fileObject;
    } catch (error) {
      console.error("Error parsing Base64 string:", error);
      return null;
    }
  };

  const parts =
    typeof materialInfo?.partDrawing === "string"
      ? materialInfo.partDrawing.split(";;")
      : [];
  const partsObj = parts.map(parseBase64String).filter(Boolean);

  const renderFileLink = (file, index) => {
    if (!file) return null;
    let fileName = "";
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
      fileName = file.fileName;
    } else if (file.fileType.startsWith("image/")) {
      fileUrl = URL.createObjectURL(
        new Blob([byteArray], { type: file.fileType })
      );
      type = "image";
      fileName = file.fileName;
    } else if (file.fileType === "text/plain") {
      fileUrl = atob(file.base64String);
      type = "text";
      fileName = file.fileName;
    } else if (file.fileType.includes("spreadsheetml")) {
      const workbook = XLSX.read(byteArray, { type: "array" });
      const html = XLSX.utils.sheet_to_html(
        workbook.Sheets[workbook.SheetNames[0]]
      );
      fileUrl = html;
      type = "excel";
      fileName = file.fileName;
    }

    return (
      // <div>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (fileUrl) {
              handleOpenDialog(fileUrl, type,fileName);
            } else {
              console.error("No valid file URL generated.");
            }
          }}
          style={{
            textDecoration: "none",
            color: "#007bff",
             fontSize: "40px",
            position : 'relative',
            top : 8
          }}
        >
         {type === 'pdf' ? <RiFilePdf2Fill /> : type === 'excel' ? <RiFileExcel2Fill /> : type === 'text' ? <PiFileTxtFill /> : <RiImageFill />}
        </a>
      // </div>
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
