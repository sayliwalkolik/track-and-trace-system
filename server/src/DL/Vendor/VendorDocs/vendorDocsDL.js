const con = require("../../DB/databaseConCompany");

const addNewVendorDocs = async (poDocs) => {
  try {
    const parts = poDocs.files.map((part) => part.base64String).join(";;");
    const query = `INSERT INTO vendorpodocs(vendor_docs,po_id,material_id,stage,latitude,longitude) VALUES(?,?,?,?,?,?)`;

    const values = [
        parts,
        poDocs.po_id,
        poDocs.material_id,
        poDocs.stage,
        poDocs.latitude || '18.512000',
        poDocs.longitude || '73.835900'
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
        message: "New Docs added successfully",
        results,
      };
    } else {
      return { status: 422, message: "Missing required fields", results };
    }
  } catch (error) {
    console.error("Error adding new Docs:", error);
    return { status: 500, message: "Internal Server Error", error };
  }
};

const fetchVendorDocs = async (poId) => {
  try {
    const query = `SELECT v.*,p.product_id,product_name
FROM vendorpodocs v
JOIN purchaseorder po ON po.po_id = v.po_id
JOIN quotation q ON q.quotation_id = po.quotation_id
JOIN quotematerials qm ON qm.quotation_id = q.quotation_id AND qm.material_id = v.material_id
JOIN products p ON p.product_id = qm.product_id 
WHERE v.po_id = ?;
`;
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
        message: "Docs's fetched successfully",
        docs: results,
      };
    } else {
      return { status: 204, message: "No Docs's Found" };
    }
  } catch (error) {}
};

module.exports = {
    addNewVendorDocs,fetchVendorDocs
}