const con = require("../../DB/databaseConCompany");

const getVendorInfo = async () => {
  try {
    const query =
      "SELECT vendor_id,vendor_firm,email,phone,city,state,country,firm_status,firm_type from vendor";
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
        message: "Vendors fetched successfully",
        vendor: results,
      };
    } else {
      return { status: 404, message: "No Vendor Found" };
    }
  } catch (error) {
    console.error("Error executing getVendorInfo :", error);
  }
};

const getNewlyRegisteredVendors = async () => {
  try {
    const query =
      "SELECT vendor_id,vendor_firm,email,phone,city,state,country,firm_status,firm_type,active_status from vendor WHERE active_status = 'NEW'";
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
        message: "Vendors fetched successfully",
        vendor: results,
      };
    } else {
      return { status: 404, message: "No Vendor Found" };
    }
  } catch (error) {
    console.error("Error executing getNewlyRegisteredVendors :", error);
  }
}

const getRejectedVendors = async () => {
  try {
    const query =
      "SELECT vendor_id,vendor_firm,email,phone,city,state,country,firm_status,firm_type,active_status from vendor WHERE active_status = 'INACTIVE'";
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
        message: "Vendors fetched successfully",
        vendor: results,
      };
    } else {
      return { status: 404, message: "No Vendor Found" };
    }
  } catch (error) {
    console.error("Error executing getRejectedVendors :", error);
  }
}

const getActiveVendors = async () => {
  try {
    const query =
      "SELECT vendor_id,vendor_firm,email,phone,city,state,country,firm_status,firm_type,active_status from vendor WHERE active_status = 'ACTIVE'";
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
        message: "Vendors fetched successfully",
        vendor: results,
      };
    } else {
      return { status: 404, message: "No Vendor Found" };
    }
  } catch (error) {
    console.error("Error executing getRejectedVendors :", error);
  }
}

const acceptVendor = async (vendorId) => {
  try {
    const query = `UPDATE vendor SET active_status = 'ACTIVE' WHERE vendor_id = ?`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId], (err, results) => {
        if (err) {
          console.error("Query error:", err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.affectedRows > 0) {
      return {
        status: 200,
        message: "Vendor Activated successfully: " + vendorId,
      };
    } else {
      return { status: 404, message: "Vendor Not Found" };
    }
  } catch (error) {
    console.error("Error executing acceptVendor:", error);
    return { status: 500, message: "Internal Server Error" };
  }
};

const rejectVendor = async (vendorId) => {
  try {
    const query = `UPDATE vendor SET active_status = 'INACTIVE' WHERE vendor_id = ?`;
    const results = await new Promise((resolve, reject) => {
      con.query(query, [vendorId], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.affectedRows > 0) {
      return {
        status: 200,
        message: "Vendor Deactivated successfully: " + vendorId,
      };
    } else {
      return { status: 404, message: "Vendor Not Found" };
    }
  } catch (error) {
    console.error("Error executing rejectVendor:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};

module.exports = {
  getVendorInfo,
  getNewlyRegisteredVendors,
  getRejectedVendors,
  getActiveVendors,
  acceptVendor,
  rejectVendor,
};
