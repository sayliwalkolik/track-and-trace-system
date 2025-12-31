const con = require("../../DB/databaseConCompany");
const uploadDocs = require("../../../BL/UploadRFQDocs/rfqDocs");

// const addNewRFQ = async (RFQ,files) => {
//   try {
//     const {
//       preparedBy,
//       date,
//       validTill,
//       project,
//       materialInfo,
//       selectedVendors,
//       product_id,
//     } = RFQ;
//     const query = `INSERT INTO RFQ (prepareby,date,validTill, project_id,status) VALUES (?,?,?,?,?)`;
//     const values = [preparedBy, date, validTill, project?.project_id, "NEW"];

//     const results = await new Promise((resolve, reject) => {
//       con.query(query, values, (err, results) => {
//         if (err) {
//           reject(err);
//         } else {
//           resolve(results);
//         }
//       });
//     });

//     if (results.affectedRows > 0) {
//       const rfqId = results.insertId;
//       materialInfo?.map(async (material) => {
//         const addMaterialRes = await addMaterial(
//           material.quantity,
//           files
//         );
//         if (addMaterialRes?.status === 201) {
//           const materialId = addMaterialRes.results.insertId;
//           selectedVendors?.map(async (vendor) => {
//             const addRFQVendorRes = await addNewRFQVendorMaterials(
//               rfqId,
//               project.project_id,
//               materialId,
//               product_id,
//               vendor
//             );
//             const messages = [...addRFQVendorRes?.message]
//             console.log(messages);
//           });
//         }
//         return { status: 201, message: "New RFQ Added" };
//       });
//     } else {
//       return { status: 500, message: "Internal Server Error" };
//     }
//   } catch (error) {
//     console.error("Error executing NewRFQ:", error);
//   }
// };

const addNewRFQ = async (RFQ) => {
  try {
    const {
      preparedBy,
      date,
      validTill,
      project,
      materialInfo,
      selectedVendors,
      rfqNo,
    } = RFQ || {};

    if (!preparedBy || !date || !validTill || !project?.project_id) {
      throw new Error("Missing required RFQ fields.");
    }

    const query = `INSERT INTO RFQ (prepareby, date, validTill, project_id, status,rfq_no) VALUES (?, ?, ?, ?, ?,?)`;
    const values = [
      "Neilsoft Ltd.",
      date,
      validTill,
      project?.project_id,
      "NEW",
      rfqNo,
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
      const rfqId = results.insertId;

      if (Array.isArray(materialInfo)) {
        for (const material of materialInfo) {
          const addMaterialRes = await addMaterial(
            material.quantity,
            material.partDrawing
          );
          if (addMaterialRes?.status === 201) {
            console.log(material, addMaterialRes.message);

            const materialId = addMaterialRes.results.insertId;

            if (Array.isArray(selectedVendors)) {
              for (const vendor of selectedVendors) {
                const addRFQVendorRes = await addNewRFQVendorMaterials(
                  rfqId,
                  project.project_id,
                  materialId,
                  material?.productId,
                  vendor
                );
                console.log(addRFQVendorRes);
              }
            }
          }
        }
      }
      return { status: 201, message: "New RFQ Added" };
    } else {
      return { status: 500, message: "Failed to add RFQ" };
    }
  } catch (error) {
    console.error("Error executing NewRFQ:", error);
    throw error;
  }
};

const addNewRFQVendorMaterials = async (
  rfqId,
  project_id,
  materialId,
  product_id,
  vendor
) => {
  try {
    const query = `INSERT INTO rfqsclientsprojectsmaterials (rfq_id,project_id,material_id,product_id,vendor_id) VALUES (?,?,?,?,?)`;
    const values = [
      rfqId,
      project_id,
      materialId,
      product_id,
      vendor.vendor_id,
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
        message: `New RFQ Send To Vendor : ${vendor.vendor_firm}`,
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {}
};

const addMaterial = async (quantity, partDrawing) => {
  try {
    const parts = partDrawing.map((part) => part.base64String).join(";;");
    const query = `INSERT INTO materials(quantity,part_drawing) VALUES (?,?)`;
    const values = [quantity, parts];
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
      return { status: 201, message: "New Material Added", results };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error executing addMaterial:", error);
  }
};

const fetchAllRFQ = async () => {
  try {
    const query = `SELECT distinct
        rc.vendor_id,
        r.rfq_id,
        r.prepareby,
        r.date,
        r.validtill,
        r.project_id,
        pr.project_name,
        r.status,
        r.rfq_no,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'productId', pd.product_id,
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

const fetchAllRFQByVendor = async (vendorId) => {
  try {
    const query = `SELECT
    rc.vendor_id,
    r.rfq_id,
    r.prepareby,
    r.date,
    r.validtill,
    r.project_id,
    pr.project_name,
    r.status,
    r.rfq_no,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productId', pd.product_id,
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
    rc.vendor_id = ?
GROUP BY 
    rc.vendor_id, r.rfq_id, r.prepareby, r.date, r.validtill, r.project_id, pr.project_name,r.status;
`;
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
        message: "RFQ's fetched successfully",
        RFQs: results,
      };
    } else {
      return { status: 204, message: "No RFQ's Found" };
    }
  } catch (error) {}
};

const fetchRFQById = async (vendorId, rfqId) => {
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

// const getRFQStatus = async (vendorId) => {
//   try {
//     let query;
//     if (vendorId) {
//       query = `SELECT
//         r.rfq_id,r.rfq_no,
//         q.quotation_id,
//         q.quotation_no
//         FROM rfq r
//         JOIN quotation q ON q.rfq_id = r.rfq_id
//         WHERE q.vendor_id = ?`;
//     } else {
//        query = `SELECT
//         r.rfq_id,r.rfq_no,
//         q.quotation_id,
//         q.quotation_no
//         FROM rfq r
//         JOIN quotation q ON q.rfq_id = r.rfq_id`;
//     }

//     const results = await new Promise((resolve, reject) => {
//       con.query(query, [vendorId], (err, results) => {
//         if (err) {
//           reject(err);
//         } else {
//           resolve(results);
//         }
//       });
//     });

//     if (results.length > 0) {
//       return {
//         status: 200,
//         message: "RFQ fetched successfully",
//         RFQ: results,
//       };
//     } else {
//       return { status: 204, message: "No RFQ Found" };
//     }
//   } catch (error) {}
// };

const getRFQStatus = async (vendorId, role) => {
  try {
    let query;
    let params = [];
    console.log(role);

    if (role !== "ADMIN") {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id
        WHERE q.vendor_id = ?`;
      params = [vendorId];
    } else {
      query = `
        SELECT r.rfq_id, r.rfq_no,
               q.quotation_id, q.quotation_no
        FROM rfq r 
        JOIN quotation q ON q.rfq_id = r.rfq_id`;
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

const getRFQInsight = async () => {
  try {
    const query = `SELECT r.rfq_id,pm.material_id,pm.final_quantity FROM rfqsclientsprojectsmaterials rc
JOIN rfq r ON r.rfq_id = rc.rfq_id
JOIN projects pr ON pr.project_id = r.project_id
JOIN materials m ON m.material_id = rc.material_id
JOIN products pd ON pd.product_id = rc.product_id
JOiN quotation q ON q.rfq_id = r.rfq_id
JOIN purchaseorder po ON po.quotation_id = q.quotation_id
JOIN purchasematerial pm ON pm.po_id = po.po_id
GROUP BY pm.final_quantity,r.rfq_id,pm.material_id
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
  } catch (error) {}
};

module.exports = {
  fetchAllRFQ,
  addMaterial,
  addNewRFQ,
  fetchRFQById,
  fetchAllRFQByVendor,
  getRFQStatus,
  getRFQInsight,
};
