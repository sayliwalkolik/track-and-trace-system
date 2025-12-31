// import React from 'react';
// import {
//   Table, TableBody, TableCell, TableContainer,
//   TableHead, TableRow, Typography, Paper, Box,
//   Divider
// } from '@mui/material';

// const DynamicCSQTable = ({ vendors, items, costDetails, packagingTransport, packCostDetails, duties, totalCostDetails, notes }) => {

//   const styles = {
//     thinBorder: {
//       border: "0.5px solid #E5E7EB",
//       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
//       backgroundColor: "rgba(255,255,255, 0.24)",
//     },
//   };

//   return (
//     <Box sx={{ ...styles.thinBorder, width: '90%', justifyContent: 'center', alignContent: 'center', display: 'flex', gap: 2 }}>
//       <Box p={2}>
//         <Typography>
//           CSQ For RFQ : 1
//         </Typography>
//         <Divider />
//         <TableContainer component={Paper}>
//           <Table size="small" sx={{ }}>
//             <TableHead>
//               <TableRow>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Item No.</TableCell>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Description<br />Supplies & Services for</TableCell>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Section</TableCell>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Description</TableCell>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Unit</TableCell>
//                 <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>Quantity</TableCell>
//                 {vendors.map((vendor, index) => (
//                   <TableCell key={index} colSpan={2} align="center" sx={{ border: '0.5px solid #E5E7EB' }}>
//                     <Typography variant="subtitle2">{vendor.name}</Typography>
//                     <Typography variant="caption">Date: {vendor.date}</Typography><br />
//                     <Typography variant="body2">{vendor.currency}</Typography>
//                   </TableCell>
//                 ))}
//               </TableRow>
//               <TableRow >
//                 {vendors.map((_, index) => (
//                   <React.Fragment key={index}>
//                     <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Unit Price</TableCell>
//                     <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Total Price</TableCell>
//                   </React.Fragment>
//                 ))}
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {items.map((item, index) => (
//                 <TableRow key={index}>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.itemNo}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.name}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.section}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.description}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.unit}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{item.quantity}</TableCell>
//                   {vendors.map((_, vIndex) => (
//                     <React.Fragment key={vIndex}>
//                       <TableCell sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{item.prices[vIndex]?.unitPrice || '-'}</TableCell>
//                       <TableCell sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{item.prices[vIndex]?.totalPrice || '-'}</TableCell>
//                     </React.Fragment>
//                   ))}
//                 </TableRow>
//               ))}

//               {/* Totals */}
//               {costDetails.map((row, index) => (
//                 <TableRow key={index}>
//                   <TableCell colSpan={6} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}><strong>{row.label}</strong></TableCell>
//                   {row.values.map((val, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{val}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}

//               {packagingTransport.map((row, index) => (
//                 <TableRow key={index}>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.itemNo || '-'}</TableCell>
//                   <TableCell colSpan={1} sx={{ border: '0.5px solid #E5E7EB', }}>{row.label}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.section || '-'}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.applicability}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.unit || '-'}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.quantity || '-'}</TableCell>
//                   {row.values.map((val, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{val}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}

//               {packCostDetails.map((row, index) => (
//                 <TableRow key={index}>
//                   <TableCell colSpan={6} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}><strong>{row.label}</strong></TableCell>
//                   {row.values.map((val, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{val}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}

//               {/* Duties & Taxes */}
//               {duties.map((row, index) => (
//                 <TableRow key={index}>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.itemNo || '-'}</TableCell>
//                   <TableCell colSpan={1} sx={{ border: '0.5px solid #E5E7EB', }}>{row.label}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.section || '-'}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.applicability}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.unit || '-'}</TableCell>
//                   <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{row.quantity || '-'}</TableCell>
//                   {row.values.map((val, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{val}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}

//               {totalCostDetails.map((row, index) => (
//                 <TableRow key={index} sx={{}}>
//                   <TableCell colSpan={6} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}><strong>{row.label}</strong></TableCell>
//                   {row.values.map((val, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'right' }}>{val}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}

//               <TableRow>
//                 <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB', }}>{'Notes'}</TableCell>
//                 <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB', }}>{'Comments'}</TableCell>
//                 <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB', }}>{'Target'}</TableCell>
//               </TableRow>

//               {/* Notes Section */}
//               {notes.map((note, index) => (
//                 <TableRow key={index}>
//                   <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{note.label}</TableCell>
//                   <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{note.comment}</TableCell>
//                   <TableCell colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{note.target}</TableCell>
//                   {note.targets.map((target, idx) => (
//                     <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target}</TableCell>
//                   ))}
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Box>
//     </Box>
//   );
// };

// export default DynamicCSQTable;

import { Box, Button, Divider, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getQuotations, getQuotationsByRFQ } from '../../Services/Quotation/quotation.service';
import { useNavigate } from 'react-router-dom';
import logger from 'react-logger';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { details } from '../prepareRFQ/config';
import logo from "../../Images/Logos/neilsoftLogo-removebg-preview.png";

const GenerateCSQ = ({ quote }) => {
  const [quotes, setQuotes] = useState([]);
  const navigate = useNavigate();
  const [prices, setPrices] = useState(null);

  const fetchQuotes = async () => {
    try {
      const response = await getQuotationsByRFQ(quote?.rfq_id);
      console.log(response, 'qorew');
      const filtered = response.map((resp) => ({
  ...resp,
  materialInfo: [...resp.materialInfo].sort((a, b) =>
    a.productName.localeCompare(b.productName)
  ),
}));
      setQuotes(filtered);
    } catch (error) {
      logger.error("Error fetching RFQs:", error);
    }
  };

  const processQuote = () => {
    try {
      const prices = quotes?.map((quote) => {
        console.log(quote);
        return quote.materialInfo?.map((material) => ({
          vendorNames: quote.vendor_firm,
          unitPrice: material?.unitPrice,
          totalPrice: (material?.unitPrice ?? 0) * (material?.quantity ?? 0),
        })) || [];
      });

      setPrices(prices)
    } catch (error) {
      console.error('Error processing quote:', error);
    }
  };

  const handleDownload = () => {
    const input = document.getElementById("pdfContent");

    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    html2canvas(input, {
      scale: 2,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = canvas.width / 10;
      const imgHeight = (canvas.height / canvas.width) * pageWidth;

      const finalHeight = imgHeight > pageHeight ? pageHeight : imgHeight;

      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, finalHeight);
      pdf.save(`CSQ-${quotes?.length && quotes[0]?.rfq_no}.pdf`);
    });
  };

  useEffect(() => {
    fetchQuotes();
  }, [quote]);

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
     thinNBorder: {
      border: "0.5px solid #E5E7EB",
      //  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <div style={{ ...styles.thinBorder, display: 'flex', flexDirection: 'column', justifyContent: 'center', overflowX: 'auto', width: '80%', margin: 'auto', height: 'auto', borderRadius: 5, padding: 30, gap: 10 }}>
      <Box id="pdfContent" sx={{ overflowX: 'auto', display: 'flex', flexDirection: 'column', gap: 2, padding: 3 }}>
        <Typography variant='h5' fontWeight='bold' textAlign='center' margin='auto'>
          CSQ
        </Typography>
        <Divider />
        <TableContainer sx={{ ...styles.thinNBorder, borderRadius : 3 }}>
          <Table size="small" sx={{}}>
            <TableHead>
            </TableHead>
            <TableHead>
              <TableRow>
                <TableCell rowSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>
                    <Typography fontWeight='bold'>RFQ NO : {quotes?.length && quotes[0]?.rfq_no}</Typography>
                  <Typography fontWeight='bold'>Project : {quotes?.length && quotes[0]?.project_name}</Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignContent: "space-between",
                      margin: "auto",
                      gap: "50px",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ alignItems: "start" }}>
                      <Typography textAlign="left" fontWeight="bold">
                        {details.CONTACT_NAME}
                      </Typography>
                      {/* <Typography textAlign="left" fontWeight="bold">
                        {details.CONTACT_ADDRESS}
                      </Typography> */}
                      <Typography textAlign="left" fontWeight="bold">
                        {details.PHONE}
                      </Typography>
                      <Typography textAlign="left" fontWeight="bold">
                        {details.EMAIL_ADDRESS}
                      </Typography>
                    </Box>
                    <Box sx={{ alignItems: "end" }}>
                      <img
                        src={logo}
                        alt="Robot"
                        width="100%"
                        style={{ maxWidth: "700px", margin: "auto" }}
                      />
                    </Box>
                  </Box>
                </TableCell>
                {quotes?.map((vendor, index) => (
                  <TableCell key={index} colSpan={2} align="center" sx={{ border: '0.5px solid #E5E7EB' }}>
                    <Typography variant="subtitle2">{vendor.vendor_firm}</Typography>
                    <Typography variant="body2">{vendor.currency}</Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableHead >
                  <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Product Name</TableCell>
                  <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Description</TableCell>
                  <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>UOM</TableCell>
                  <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Quantity</TableCell>
                  <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Currency</TableCell>
                </TableHead>
                {quotes?.map((vendor, i) => (
                  <React.Fragment key={i}>
                    <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Unit Price</TableCell>
                    <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Total Price</TableCell>
                  </React.Fragment>
                ))}
              </TableRow>
              {quotes?.length && quotes[0]?.materialInfo?.map((material, index) => {
                const rowPrices = quotes?.map((quote) => {
                  const unitPrice = quote.materialInfo?.[index]?.unitPrice ?? 0;
                  const quantity = quote.materialInfo?.[index]?.quantity ?? 0;
                  const totalPrice = unitPrice * quantity;
                  return { unitPrice, totalPrice };
                });

                return (
                  <TableRow key={index}>
                    <TableHead>
                      <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>{material.productName}</TableCell>
                      <TableCell sx={{ border: '0.5px solid #E5E7EB', width: '100px' }}>{material.productDesc}</TableCell>
                      <TableCell sx={{ border: '0.5px solid #E5E7EB', width: '75px' }}>{material.UOM}</TableCell>
                      <TableCell sx={{ border: '0.5px solid #E5E7EB', width: '100px' }}>{material.quantity}</TableCell>
                      <TableCell sx={{ border: '0.5px solid #E5E7EB', width: '100px' }}>{material.currency}</TableCell>
                    </TableHead>
                    {rowPrices.map((price, i) => (
                      <React.Fragment key={i}>
                        <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>{price.unitPrice}</TableCell>
                        <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>{price.totalPrice}</TableCell>
                      </React.Fragment>
                    ))}
                  </TableRow>
                );
              })}
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB', }}>Total Estimate</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB', textAlign: 'center' }}>{target.materialInfo[0].currency} {target.total_estimate}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>RFP Date</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.date}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Quote Date</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.quotation_date}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Delivery Date</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.materialInfo[0].deliveryDate}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Packaging</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.packaging_terms}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Insurance</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.insurance_terms}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Taxes</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.taxes}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Payment</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.payment_terms}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Inco</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.income_terms}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: '0.5px solid #E5E7EB' }}>Other</TableCell>
                {quotes?.map((target, idx) => (
                  <TableCell key={idx} colSpan={2} sx={{ border: '0.5px solid #E5E7EB' }}>{target.other_terms}</TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Box sx={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <Button variant="contained" onClick={handleDownload}>
          Download
        </Button>
      </Box>
    </div>
  )
}

export default GenerateCSQ


