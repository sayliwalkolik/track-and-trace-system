const con = require("../../DB/databaseConCompany");

const fetchAllQuotation = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'materialId',m.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'partDrawing',m.part_drawing,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date
        )
    ) AS materialInfo
FROM 
    quotation q
JOIN 
    vendor v ON v.vendor_id = q.vendor_id
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id    
GROUP BY 
    q.quotation_id, v.vendor_firm;`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "Quotation's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Quotation's Found" };
    }
  } catch (error) {}
};

const fetchAllQuotationByVendor = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    JSON_ARRAYAGG(
        JSON_OBJECT(
         'materialId',m.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'partDrawing',m.part_drawing,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date
        )
    ) AS materialInfo
FROM 
    quotation q
JOIN 
    vendor v ON v.vendor_id = q.vendor_id
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id    
WHERE 
    q.vendor_id = ?    
GROUP BY 
    q.quotation_id, v.vendor_firm;`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "Quotation's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Quotation's Found" };
    }
  } catch (error) {}
};

const fetchQuotationByRFQ = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    JSON_ARRAYAGG(
        JSON_OBJECT(
         'materialId',m.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'partDrawing',m.part_drawing,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date
        )
    ) AS materialInfo
FROM 
    quotation q
JOIN 
    vendor v ON v.vendor_id = q.vendor_id
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id    
WHERE 
    q.rfq_id = ?    
GROUP BY 
    q.quotation_id, v.vendor_firm;`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "Quotation's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Quotation's Found" };
    }
  } catch (error) {
    // throw error;
  }
};

// const addNewQuotation = async (quotation) => {
//   try {
//     const query = `INSERT INTO quotation(rfq_id,packaging_terms,insurance_terms,taxes,payment_terms,income_terms,other_terms,vendor_id,quotation_date) VALUES(?,?,?,?,?,?,?,?,?)`;
//     console.log(quotation, 'quote');

//     const values = [
//       quotation.rfq_id,
//       quotation.packaging_terms,
//       quotation.insurance_terms,
//       quotation.taxes,
//       quotation.payment_terms,
//       quotation.income_terms,
//       quotation.other_terms,
//       quotation.vendor_id,
//       quotation.quotation_date,
//     ];

//     const results = await new Promise((resolve, reject) => {
//       con.query(query, values, (err, results) => {
//         if (err) {
//           reject(err);
//         } else {
//           resolve(results);
//         }
//       });
//     });

//     console.log(results, 'res');

//     if (results.affectedRows > 0) {
//       // return {
//       //   status: 201,
//       //   message: "New Quotation's Added",
//       //   results,
//       // };
//       const quoteId = results?.insertId;
//       const materials = quotation?.materialInfo
//       const res = Promise.all(materials?.map(async (material,quoteId) => {
//         const res = await addNewQuotedMaterial(material);
//         console.log(res);
//       }));

//     } else {
//       return { status: 422, message: "Missing required fields", results };
//     }
//   } catch (error) {
//     console.error('Error adding new quotation:', error);
//     return { status: 500, message: "Internal Server Error", error };
//   }
// };

const addNewQuotation = async (quotation) => {
  try {
    const query = `INSERT INTO quotation(rfq_id,packaging_terms,insurance_terms,taxes,payment_terms,income_terms,other_terms,vendor_id,quotation_date,total_estimate,quotation_no,quotation_validity) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`;

    const values = [
      quotation.rfq_id,
      quotation.packaging_terms,
      quotation.insurance_terms,
      quotation.taxes,
      quotation.payment_terms,
      quotation.income_terms,
      quotation.other_terms,
      quotation.vendor_id,
      quotation.quotation_date,
      quotation.totalAmount,
      quotation.quotation_no,
      quotation.quotation_validity
    ];

    const results = await new Promise((resolve, reject) => {
      con.query(query, values, (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.affectedRows > 0) {
      const quoteId = results?.insertId;
      const materials = quotation?.materialInfo;

      if (materials && materials.length > 0) {
        const materialResponses = await Promise.all(
          materials.map(async (material) => {
            try {
              const res = await addNewQuotedMaterial(material, quoteId);
              if (res.status === 422) {
                throw error;
              }
              return res;
            } catch (err) {
              console.error("Error adding quoted material:", err);
              throw err; // Ensure errors are not silently ignored
            }
          })
        );
        console.log(materialResponses);
      }

      return {
        status: 201,
        message: "New Quotation and associated materials added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new quotation:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const addNewQuotedMaterial = async (quotedMaterial, quoteId) => {
  try {
    console.log(quotedMaterial, "quo");

    const query = `INSERT INTO quotematerials(quotation_id,currency,unit_price,estimated_amount,delivery_date,material_id,product_id) VALUES(?,?,?,?,?,?,?)`;
    const values = [
      quoteId,
      quotedMaterial.currency,
      quotedMaterial.unitPrice,
      quotedMaterial.estimatedAmount,
      quotedMaterial.deliveryDate,
      quotedMaterial.materialId,
      quotedMaterial.productId,
    ];

    const results = await new Promise((resolve, reject) => {
      con.query(query, values, (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.affectedRows > 0) {
      return {
        status: 201,
        message: "New Quote Material Added",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new quotation:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchAllCSQ = async () => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    JSON_ARRAYAGG(
        JSON_OBJECT(
         'materialId',m.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'partDrawing',m.part_drawing,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date
        )
    ) AS materialInfo
FROM 
    quotation q
JOIN 
    vendor v ON v.vendor_id = q.vendor_id
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id 
JOIN
	rfq r ON r.rfq_id = q.rfq_id
GROUP BY 
    q.quotation_id, v.vendor_firm,r.rfq_id`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "CSQ's fetched successfully",
        CSQs: results,
      };
    } else {
      return { status: 204, message: "No CSQ's Found" };
    }
  } catch (error) {}
};

const getQuoteStatus = async (vendorId, role) => {
  try {
    let query;
    let params = [];

    if (role !== "ADMIN") {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no,po.po_id,po.po_no
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        WHERE q.vendor_id = ?`;
      params = [vendorId];
    } else {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no, po.po_id,po.po_no
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id`;
    }

    const results = await new Promise((resolve, reject) => {
      con.query(query, params, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "RFQ fetched successfully",
        RFQ: results,
      };
    } else {
      return { status: 204, message: "No RFQ Found" };
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

module.exports = {
  fetchAllQuotation,
  addNewQuotation,
  fetchAllQuotationByVendor,
  fetchQuotationByRFQ,
  fetchAllCSQ,getQuoteStatus
};
