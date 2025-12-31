const con = require("../../DB/databaseConCompany");

const fetchAllRFQ = async () => {
  try {
    const query = `SELECT distinct
        rc.vendor_id,pr.project_name,r.*,q.*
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
                'finalUnitPrice', pm.final_unit_price,
                'finalQuantity', pm.final_quantity,
                'finalTotal', pm.final_total
        )
        ) AS materialInfo
    FROM
        rfqsclientsprojectsmaterials rc
    JOIN rfq r ON r.rfq_id = rc.rfq_id
    JOIN projects pr ON pr.project_id = r.project_id
    JOIN materials m ON m.material_id = rc.material_id
    JOIN products pd ON pd.product_id = rc.product_id
    JOIN quotation q ON q.rfq_id = r.rfq_id
    JOIN quotematerials qm ON qm.quotation_id = q.quotation_id
    JOIN
    purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    purchasematerial pm 
        ON pm.material_id = qm.material_id 
       AND pm.po_id = po.po_id
    GROUP BY
        rc.vendor_id, r.rfq_id, r.prepareby, r.date, r.validtill, r.project_id, pr.project_name,r.status;
    `;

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
        message: "RFQ's fetched successfully",
        RFQs: results,
      };
    } else {
      return { status: 204, message: "No RFQ's Found" };
    }
  } catch (error) {
    console.log(error);
  }
};

const fetchReportByRFQId = async (rfqId) => {
  try {
    const query = `SELECT 
    rc.vendor_id,
    r.rfq_id,
    r.prepareby,
    r.date,
    r.validtill,
    r.project_id,
    pr.project_name,
    pr.client_name,
    pr.client_address,
    pr.client_contact,
    pr.client_email,
    r.status,
    r.rfq_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productName', pd.product_name,
            'productDescription', pd.product_desc,
            'UOM', pd.UOM,
            'materialId', m.material_id,
            'quantity', m.quantity,
            'partDrawing', m.part_drawing
        )
    ) AS materialInfo
FROM 
    rfqsclientsprojectsmaterials rc
JOIN rfq r ON r.rfq_id = rc.rfq_id
JOIN projects pr ON pr.project_id = r.project_id
JOIN materials m ON m.material_id = rc.material_id
JOIN products pd ON pd.product_id = rc.product_id
WHERE 
    rc.vendor_id = ? AND r.rfq_id = ?
GROUP BY 
    rc.vendor_id, r.rfq_id, r.prepareby, r.date, r.validtill, r.project_id, pr.project_name,r.status;
`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId, rfqId], (err, results) => {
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
        message: "RFQ fetched successfully",
        RFQ: results[0],
      };
    } else {
      return { status: 204, message: "No RFQ Found" };
    }
  } catch (error) {}
};

module.exports = {
  fetchAllRFQ,
};
