const con = require("../../DB/databaseConCompany");

const fetchAllShipping = async () => {
  try {
    const query = `SELECT 
    s.*,v.vendor_firm, v.address, v.phone, v.email, po.po_no,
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
JOIN
    shipping s
        ON s.po_id = po.po_id
GROUP BY 
    q.quotation_id, v.vendor_firm, po.po_id,s.shipping_id;`;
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
        message: "Shipping's fetched successfully",
        shipping: results,
      };
    } else {
      return { status: 204, message: "No Shipping's Found" };
    }
  } catch (error) {}
};

const fetchAllShippingByVendor = async (vendorId) => {
  try {
    const query = `SELECT 
    s.*,v.vendor_firm, v.address, v.phone, v.email, po.po_no,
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
JOIN
    shipping s
        ON s.po_id = po.po_id
WHERE 
    q.vendor_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id,s.shipping_id;`;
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
        message: "Shipment's fetched successfully",
        shipping: results,
      };
    } else {
      return { status: 204, message: "No Shipment's Found" };
    }
  } catch (error) {}
};

const fetchAllShippingByRFQ = async (rfqId) => {
  try {
    const query = `SELECT 
    s.*,v.vendor_firm, v.address, v.phone, v.email, po.po_no,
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
JOIN rfq r ON r.rfq_id = q.rfq_id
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
    shipping s
        ON s.po_id = po.po_id
WHERE 
    r.rfq_id = ?
GROUP BY 
    q.quotation_id, v.vendor_firm,po.po_id,s.shipping_id;`;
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
        message: "Shipment's fetched successfully",
        shipping: results,
      };
    } else {
      return { status: 204, message: "No Shipment's Found" };
    }
  } catch (error) {}
};

const addNewShipping = async (shipment) => {
  try {
    const query = `INSERT INTO shipping(shipping_no,shipping_partner,po_id,shipping_date) VALUES(?,?,?,?)`;

    const values = [
      shipment.shipping_no,
      shipment.shipping_partner,
      shipment.po_id,
      shipment.shipping_date,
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
        message: "New Shipping added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new Shipping:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

module.exports = {
    fetchAllShipping,
    addNewShipping,fetchAllShippingByVendor,fetchAllShippingByRFQ
}