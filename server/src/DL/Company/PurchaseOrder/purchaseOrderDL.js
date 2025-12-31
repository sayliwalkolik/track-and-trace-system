const con = require("../../DB/databaseConCompany");

const fetchAllPO = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm, v.address, v.phone, v.email,
    po.po_id, po.quotation_id, po.terms, po.taxes, po.discount, po.po_date, po.total_amount, po.po_file,po.po_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productId',pm.material_id,
            'productName', p.product_name,
            'productDesc', p.product_desc,
            'UOM', p.UOM,
            'quantity', m.quantity,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date,
            'finalUnitPrice', pm.final_unit_price,
            'finalQuantity', pm.final_quantity,
            'finalTotal', pm.final_total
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
    purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    purchasematerial pm 
        ON pm.material_id = qm.material_id 
       AND pm.po_id = po.po_id
GROUP BY 
    q.quotation_id, v.vendor_firm, po.po_id;`;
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
        message: "PO's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No PO's Found" };
    }
  } catch (error) {}
};

const fetchAllPOByVendor = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    po.po_id,po.terms,po.taxes,po.discount,po.po_date,po.total_amount,po.po_file,po.po_no,
    JSON_ARRAYAGG(
         JSON_OBJECT(
            'productId',pm.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date,
            'finalUnitPrice',pm.final_unit_price,
            'finalQuantity',pm.final_quantity,
            'finalTotal',pm.final_total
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
	purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    purchasematerial pm 
        ON pm.material_id = qm.material_id 
       AND pm.po_id = po.po_id 
WHERE 
    q.vendor_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id;`;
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
        message: "PO's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No PO's Found" };
    }
  } catch (error) {}
};

const fetchPOByRFQ = async (rfqId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    po.po_id,po.terms,po.taxes,po.discount,po.po_date,po.total_amount,po.po_file,po.po_no,
    JSON_ARRAYAGG(
         JSON_OBJECT(
            'productId',pm.material_id,
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
            'quantity', m.quantity,
            'currency', qm.currency,
            'unitPrice', qm.unit_price,
            'estimatedAmount', qm.estimated_amount,
            'deliveryDate', qm.delivery_date,
            'finalUnitPrice',pm.final_unit_price,
            'finalQuantity',pm.final_quantity,
            'finalTotal',pm.final_total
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
	purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    purchasematerial pm 
        ON pm.material_id = qm.material_id 
       AND pm.po_id = po.po_id 
WHERE 
    q.rfq_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id;`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [rfqId], (err, results) => {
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
        message: "PO's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No PO's Found" };
    }
  } catch (error) {
    console.error("Error fetch PO By RFQ : ", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const addNewPO = async (purchaseOrder) => {
  try {
    const query = `INSERT INTO purchaseorder(quotation_id,terms,taxes,discount,po_date,total_amount,po_file,po_no) VALUES(?,?,?,?,?,?,?,?)`;

    const values = [
      purchaseOrder.quotation_id,
      purchaseOrder.terms,
      purchaseOrder.taxes,
      purchaseOrder.discount,
      purchaseOrder.po_date,
      purchaseOrder.total_amount,
      purchaseOrder.po_file.base64String,
      purchaseOrder.po_no,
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
      const poId = results.insertId;
      const finalQuantity = purchaseOrder.final_quantity;
      const finalUnitPrice = purchaseOrder.final_unit_price;
      const finalTotalPrice = purchaseOrder.final_total;

      if (Array.isArray(finalQuantity)) {
        Promise.all(
          finalQuantity.map(async (qt, index) => {
            const poMaterialRes = await addNewPOMaterials(
              poId,
              qt.materialId,
              purchaseOrder.quotation_id,
              finalUnitPrice?.[index]?.unitPrice,
              qt?.quantity,
              finalTotalPrice?.[index]?.total
            );
            if (poMaterialRes?.status === 201) {
              console.log(poMaterialRes.message);
            }
          })
        )
          .then(() => {
            console.log("All PO materials added successfully");
          })
          .catch((err) => {
            console.error("Error adding PO materials:", err);
          });
      }

      return {
        status: 201,
        message: "New Purchase Order added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new Purchase Order:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const addNewPOMaterials = async (
  poId,
  materialId,
  quotationId,
  finalUnitPrice,
  finalQuantity,
  finalTotal
) => {
  try {
    const query = `INSERT INTO purchasematerial(po_id,material_id,quotation_id,final_unit_price,final_quantity,final_total) VALUES(?,?,?,?,?,?)`;

    const values = [
      poId,
      materialId,
      quotationId,
      finalUnitPrice,
      finalQuantity,
      finalTotal,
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
        message: "New Purchase Materials added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new Purchase Material:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const getPOStatus = async (vendorId, role) => {
  try {
    let query;
    let params = [];

    if (role !== "ADMIN") {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no,po.po_id,po.po_no,a.acknowledgement_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id
        WHERE q.vendor_id = ?`;
      params = [vendorId];
    } else {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no, po.po_id,po.po_no,a.acknowledgement_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id`;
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
        message: "PO fetched successfully",
        RFQ: results,
      };
    } else {
      return { status: 204, message: "No PO Found" };
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

const getPOShipStatus = async (vendorId, role) => {
  try {
    let query;
    let params = [];

    if (role !== "ADMIN") {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no,po.po_id,po.po_no,a.acknowledgement_id,s.shipping_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id
        JOIN shipping s ON s.po_id = po.po_id
        WHERE q.vendor_id = ?`;
      params = [vendorId];
    } else {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no, po.po_id,po.po_no,a.acknowledgement_id,s.shipping_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id
        JOIN shipping s ON s.po_id = po.po_id`;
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
        message: "PO fetched successfully",
        RFQ: results,
      };
    } else {
      return { status: 204, message: "No PO Found" };
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

const getPOInspectionStatus = async (vendorId, role) => {
  try {
    let query;
    let params = [];

    if (role !== "ADMIN") {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no,po.po_id,po.po_no,a.acknowledgement_id,v.docs_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id
        JOIN vendorpodocs v ON v.po_id = po.po_id
        WHERE q.vendor_id = ?`;
      params = [vendorId];
    } else {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no, po.po_id,po.po_no,a.acknowledgement_id,v.docs_id
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        JOIN purchaseorder po On po.quotation_id = q.quotation_id
        JOIN acknowledgement a ON a.po_id = po.po_id
        JOIN vendorpodocs v ON v.po_id = po.po_id`;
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
        message: "PO fetched successfully",
        RFQ: results,
      };
    } else {
      return { status: 204, message: "No PO Found" };
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

module.exports = {
  fetchAllPO,
  addNewPO,
  fetchAllPOByVendor,
  fetchPOByRFQ,
  getPOStatus,
  getPOShipStatus,
  getPOInspectionStatus,
};
