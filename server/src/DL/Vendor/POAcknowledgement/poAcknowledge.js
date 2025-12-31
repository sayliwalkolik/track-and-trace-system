const con = require("../../DB/databaseConCompany");

const fetchAllAcknowledgement = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    po.po_id,po.quotation_id,po.terms,po.taxes,po.discount,po.po_date,po.total_amount,po.po_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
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
JOIN
	acknowledgement a ON a.po_id = po.po_id
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id,a.acknowledgement_id;`;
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
        message: "Acknowledgement's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {}
};

const fetchAllAcknowledgementByVendor = async (vendorId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,
    po.po_id,po.terms,po.taxes,po.discount,po.po_date,po.total_amount,po.po_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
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
JOIN
	acknowledgement a ON a.po_id = po.po_id    
WHERE 
    q.vendor_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id,a.acknowledgement_id`;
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
        message: "Acknowledgement's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {}
};

const fetchAcknowledgementByRFQ = async (rfqId) => {
  try {
    const query = `SELECT 
    q.*,
    v.vendor_firm,v.address,v.phone,v.email,po.po_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productName',p.product_name,
            'productDesc',p.product_desc,
            'UOM',p.UOM,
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
JOIN
	acknowledgement a ON a.po_id = po.po_id
WHERE 
    q.rfq_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id,a.acknowledgement_id;`;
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
        message: "Acknowledgement's fetched successfully",
        quotation: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {
    console.error("Error fetch Acknowledgement By RFQ : ", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const addNewAcknowledgement = async (purchaseOrder) => {
  try {
    const query = `INSERT INTO acknowledgement(po_id) VALUES(?)`;

    const values = [
        purchaseOrder.po_id,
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
        message: "New Acknowledgement added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new Acknowledgement:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

module.exports = {
  fetchAllAcknowledgement,
  addNewAcknowledgement,
  fetchAllAcknowledgementByVendor,
  fetchAcknowledgementByRFQ,
};
