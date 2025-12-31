const con = require("../../DB/databaseConCompany");

// const addMSP = async (msp) => {
//   try {
//     const query = `INSERT INTO msp(po_id,po_no,task_name,start_date,end_date,status,vendor_id,duration_days,actual_end_date,delayed_duration,material_id,process) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`;

//     const values = [
//       msp.po_id,
//       msp.po_no,
//       msp.task_name,
//       msp.start_date,
//       msp.end_date,
//       msp.status,
//       msp.vendor_id,
//       msp.duration_days,
//       msp?.actual_end_date ? msp?.actual_end_date : msp.end_date,
//       0,
//       msp?.tag_no,
//       msp?.process,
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

//     if (results.affectedRows > 0) {

//       const log = {
//         msp_id : results.insert_id,
//         changed_end_date : msp?.actual_end_date ? msp?.actual_end_date : msp.end_date,
//         changed_status : msp?.status,
//         changed_completion_percent : 0,
//       }

//       const resp = await addMSPLog(log);

//       return {
//         status: 201,
//         message: "New MSP added successfully",
//         results,
//       };
//     } else {
//       return { status: 422, message: "Missing required fields", results };
//     }
//   } catch (error) {
//     console.error("Error adding new msp:", error);
//     return { status: 500, message: "Internal Server Error", error };
//   }
// };

const addMSP = async (msp) => {
  try {
    const query = `
      INSERT INTO msp(
        po_id, po_no, task_name, start_date, end_date, status,
        vendor_id, duration_days, actual_end_date, delayed_duration,
        material_id, process
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      msp.po_id,
      msp.po_no,
      msp.task_name,
      msp.start_date,
      msp.end_date,
      msp.status,
      msp.vendor_id,
      msp.duration_days,
      msp.actual_end_date ?? msp.end_date,
      0,
      msp.tag_no, // ensure this is the correct property for material_id
      msp.process,
    ];

    const results = await new Promise((resolve, reject) => {
      con.query(query, values, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (results.affectedRows > 0) {
      const log = {
        msp_id: results.insertId, // ✅ fixed insert ID property
        changed_end_date: msp.actual_end_date ?? msp.end_date,
        changed_status: msp.status,
        changed_completion_percent: 0,
        changed_delay_duration : 0
      };

      await addMSPLog(log);

      return {
        status: 201,
        message: "New MSP added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const updateMSP = async (msp) => {
  try {
    if (!msp?.msp_id) {
      const resp = await addMSP(msp);
      if (resp?.status === 201) {
        return {
          status: 201,
          message: "New MSP added successfully",
          results: resp?.results,
        };
      } else {
        return {
          status: 422,
          message: "Missing required fields",
          results: resp?.results,
        };
      }
    } else {
      const query = `UPDATE msp
SET 
  actual_end_date = ?,
  status = ?,
  duration_days = ?,
  completion_percent = ?,
  delayed_duration = ?
WHERE msp_id = ?;
`;
      // console.log(msp,'msp');

      const values = [
        msp.actual_end_date,
        msp.status,
        msp.duration_days,
        msp.completion_percent,
        msp.delayed_duration,
        msp.msp_id,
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
        const log = {
          msp_id: msp.msp_id, // ✅ fixed insert ID property
          changed_end_date: msp.actual_end_date ?? msp.end_date,
          changed_status: msp.status,
          changed_completion_percent: msp.completion_percent,
          changed_delay_duration : msp.delayed_duration
        };
        const isAvailable = await validateLog(log);
        // console.log(isAvailable, "av");

        isAvailable && (await addMSPLog(log));

        return {
          status: 201,
          message: "Updated MSP successfully",
          results,
        };
      } else {
        return { status: 422, message: "Missing required fields", results };
      }
    }
  } catch (error) {
    console.error("Error adding new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchMSPByPOView = async (poId) => {
  try {
    const query = `SELECT distinct
    mp.*,po.po_date,
    v.vendor_firm,
    p.product_name
FROM
   quotation q
JOIN
	quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN
	purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    msp mp ON mp.po_id = po.po_id AND mp.material_id = qm.material_id
JOIN 
    materials m ON m.material_id = mp.material_id
JOIN 
    products p ON p.product_id = qm.product_id 
JOIN
    vendor v ON v.vendor_id = mp.vendor_id
WHERE
    po.po_id = ?
GROUP BY
    mp.msp_id, v.vendor_firm,po.po_id,p.product_name`;

    const results = await new Promise((resolve, reject) => {
      con.query(query, [poId], (err, results) => {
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
        message: "MSP fetched successfully",
        msp: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {
    console.error("Error fetching new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchMSPByPOUpdate = async (poId) => {
  try {
    const query = `SELECT distinct
    mp.*,po.po_date,
    v.vendor_firm,
   JSON_ARRAYAGG(
        JSON_OBJECT(
            'productId', m.material_id,
            'productName', p.product_name
        )
    ) AS materialInfo
FROM
   quotation q
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id        
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id
JOIN
    purchaseorder po ON po.quotation_id = q.quotation_id     
JOIN 
    msp mp ON mp.po_id = po.po_id
JOIN
    vendor v ON v.vendor_id = mp.vendor_id
WHERE
    po.po_id = ?
GROUP BY
    mp.msp_id, po.po_date, v.vendor_firm;`;

    const results = await new Promise((resolve, reject) => {
      con.query(query, [poId], (err, results) => {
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
        message: "MSP fetched successfully",
        msp: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {
    console.error("Error fetching new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchMSPByVendor = async (vendorId) => {
  try {
    const query = `SELECT 
    mp.*, 
    po.po_date,
    v.vendor_firm,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'productId', m.material_id,
            'productName', p.product_name
        )
    ) AS materialInfo
FROM 
    quotation q
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id        
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id
JOIN
    purchaseorder po ON po.quotation_id = q.quotation_id     
JOIN 
    msp mp ON mp.po_id = po.po_id
JOIN
    vendor v ON v.vendor_id = mp.vendor_id
WHERE
    v.vendor_id = ?
GROUP BY
    mp.msp_id, po.po_date, v.vendor_firm;`;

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
        message: "MSP fetched successfully",
        msp: results,
      };
    } else {
      return { status: 204, message: "No Acknowledgement's Found" };
    }
  } catch (error) {
    console.error("Error fetching new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchAllMSP = async () => {
  try {
    const query = `SELECT 
    mp.*,po.po_date,
    v.vendor_firm,
    p.product_name,
     JSON_ARRAYAGG(
         JSON_OBJECT(
            'productId',m.material_id,
            'productName',p.product_name
    )
  ) AS materialInfo
FROM 
    quotation q
JOIN 
    quotematerials qm ON qm.quotation_id = q.quotation_id        
JOIN 
    materials m ON m.material_id = qm.material_id
JOIN 
    products p ON p.product_id = qm.product_id
JOIN
    purchaseorder po ON po.quotation_id = q.quotation_id     
JOIN 
    msp mp ON mp.po_id = po.po_id
JOIN
    vendor v ON v.vendor_id = mp.vendor_id
GROUP BY
    mp.msp_id, v.vendor_firm, p.product_name,po.po_id`;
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
        message: "MSP's fetched successfully",
        msp: results,
      };
    } else {
      return { status: 204, message: "No MSP's Found" };
    }
  } catch (error) {
    console.error("Error fetching all msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const addMSPLog = async (msp) => {
  try {
    const updateDate = new Date();
    const dateString = `${updateDate.getFullYear()}-${
      updateDate.getMonth() + 1
    }-${updateDate.getDate()} ${updateDate.getHours()}:${updateDate.getMinutes()}:${updateDate.getSeconds()}`;

    const query = `INSERT INTO msplog(msp_id,changed_end_date,changed_status,changed_completion_percent,updation_date,changed_delay_duration) VALUES(?,?,?,?,?,?)`;

    const values = [
      msp.msp_id,
      msp?.changed_end_date,
      msp.changed_status,
      msp?.changed_completion_percent,
      dateString,
      msp?.changed_delay_duration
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
        message: "New MSP Log added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new msp log:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const getSingleLog = async (mspId) => {
  try {
    const query = `SELECT * FROM msplog WHERE msp_id = ? ORDER by updation_date DESC`;

    const results = await new Promise((resolve, reject) => {
      con.query(query, [mspId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });

    if (results.length > 0) {
      return {
        status: 200,
        message: "MSP Log fetched successfully",
        result: results[0],
      };
    } else {
      return { status: 204, message: "No Log Found", results };
    }
  } catch (error) {
    console.error("Error fetching new msp:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const validateLog = async (log) => {
  try {
    const result = await getSingleLog(log?.msp_id);

    const beforeUpdationLog = result.result;
    if (!beforeUpdationLog) return false;

    const isSameEndDate =
      new Date(beforeUpdationLog.changed_end_date).getTime() ===
      new Date(log.changed_end_date).getTime();

    const isSameStatus =
      beforeUpdationLog.changed_status === log.changed_status;

    const isSameCompletionPercent =
      Number(beforeUpdationLog.changed_completion_percent) ===
      Number(log.changed_completion_percent);

    const isSameDelayDuration =
      Number(beforeUpdationLog.changed_delay_duration) ===
      Number(log.changed_delay_duration);

    return !isSameEndDate || !isSameStatus || !isSameCompletionPercent || !isSameDelayDuration;
  } catch (error) {
    console.error("Error validating log:", error);
    return false;
  }
};

const fetchLogs = async (poId) => {
  try {
    const query = `SELECT distinct
    mp.*,po.po_date,
    v.vendor_firm,
    p.product_name,
    ml.*
FROM
   quotation q
JOIN
	quotematerials qm ON qm.quotation_id = q.quotation_id
JOIN
	purchaseorder po ON po.quotation_id = q.quotation_id
JOIN
    msp mp ON mp.po_id = po.po_id AND mp.material_id = qm.material_id
JOIN
	msplog ml ON ml.msp_id = mp.msp_id
JOIN
    materials m ON m.material_id = mp.material_id
JOIN 
    products p ON p.product_id = qm.product_id 
JOIN
    vendor v ON v.vendor_id = mp.vendor_id
WHERE
    po.po_id = ?
GROUP BY
    mp.msp_id, v.vendor_firm,po.po_id,p.product_name,ml.log_id`;

    const results = await new Promise((resolve, reject) => {
      con.query(query, [poId], (err, results) => {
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
        message: "Logs fetched successfully",
        logs: results,
      };
    } else {
      return { status: 204, message: "No Logs's Found" };
    }
  } catch (error) {
    console.error("Error fetching new logs:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

module.exports = {
  addMSP,
  fetchMSPByPOView,
  fetchMSPByPOUpdate,
  fetchMSPByVendor,
  fetchAllMSP,
  updateMSP,
  fetchLogs,
};
