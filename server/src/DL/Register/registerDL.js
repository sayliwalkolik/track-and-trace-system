const con = require("../DB/databaseConCompany");
const bcrypt = require("bcryptjs");

const registerVendor = async (vendor) => {
  try {
    const {
      vendorName,
      address,
      city,
      state,
      postalCode,
      country,
      phone,
      email,
      password,
      website,
      vendorDescription,
      additionalInfo,
      gstNo,
      panNo,
      firmType,
      firmStatus,
      msmeStatus,
      contactPerson,
      contactPersonDesignation,
      firmServices,
      bankName,
      branchName,
      beneficiaryName,
      accountNo,
      bankAddress,
    } = vendor;

    // const query = `INSERT INTO user(email,vendor_firm,address,city,state,postal_code,country,phone,website,firm_type,firm_status,gst_no,pan_no,contact_person,designation_contact_person,msme_status,vendor_service,vendor_description,additional_info,bank_name,branch_name,beneficiary_name,account_no,bank_address) VALUES
    // ("${email}","${vendorName}","${address}","${city}","${state}","${postalCode}","${country}","${phone}","${website}","${firmType}","${firmStatus}","${gstNo}","${panNo}",
    // "${contactPerson}","${contactPersonDesignation}","${msmeStatus}","${firmServices
    //   .toString()
    //   .replaceAll(
    //     ",",
    //     " "
    //   )}","${vendorDescription}",${additionalInfo},"${bankName}","${branchName}","${beneficiaryName}","${accountNo}","${bankAddress}")`;
    const hashedpassword = await bcrypt.hash(password, 10);
    const query = `INSERT INTO vendor(email, password , vendor_firm, address, city, state, postal_code, country, phone, website, firm_type, firm_status, gst_no, pan_no, contact_person, designation_contact_person, msme_status, vendor_service, vendor_description, additional_info , bank_name, branch_name, beneficiary_name, account_no, bank_address,active_status) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)`;

    const values = [
      email,
      hashedpassword,
      vendorName,
      address,
      city,
      state,
      postalCode,
      country,
      phone,
      website,
      firmType,
      firmStatus,
      gstNo,
      panNo,
      contactPerson,
      contactPersonDesignation,
      msmeStatus,
      firmServices.toString().replaceAll(",", " "),
      vendorDescription,
      additionalInfo,
      bankName,
      branchName,
      beneficiaryName,
      accountNo,
      bankAddress,
      "NEW",
    ];
    // const results = await new Promise((resolve, reject) => {
    //   con.query(query, (err, results) => {
    //     if (err) {
    //       reject(err);
    //     } else {
    //       resolve(results);
    //     }
    //   });
    // });

    //     if (results.affectedRows > 0) {
    //       return { status: 201, message: "New Vendor Registered" };
    //     } else {
    //       return { status: 500, message: "Internal Server Error" };
    //     }
    //   } catch (error) {
    //     console.log("Error executing registerVendor: ", error);
    //     return { status: 500, message: "Internal Server Error" };
    //   }
    // };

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
      return { status: 201, message: "New Vendor Registered" };
    } else {
      return { status: 500, message: "Internal Server Error" };
    }
  } catch (error) {
    console.error("Error executing registerVendor:", error);
  }
};

const registerCompanyUser = async (user) => {
  try {
    const { email, password, firstName, lastName, status, role } = user;
    const hashedpassword = await bcrypt.hash(password, 10);
    const query =
      "INSERT INTO user(email,password,role,firstname,lastname) VALUES(?,?,?,?,?);";
    const values = [email, hashedpassword, role, firstName, lastName];
    const results = await new Promise((resolve, reject) => {
      conCompany.query(query, values, (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.affectedRows > 0) {
      return { status: 201, message: "New User Registered" };
    } else {
      return { status: 500, message: "Internal Server Error" };
    }
  } catch (error) {
    console.error("Error executing registerCompanyUser:", error);
  }
};

module.exports = {
  registerVendor,
  registerCompanyUser,
};
