const con = require("../DB/databaseConCompany");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const secretPassphrase = "c0mPlexP@ssw0rd!";

const secretKey = crypto
  .createHmac("sha256", secretPassphrase)
  .update("unique_salt_for_application")
  .digest("hex");

const loginUser = async (email, password) => {
  try {
    const query = "SELECT * FROM vendor u WHERE u.email = ?";
    const results = await new Promise((resolve, reject) => {
      con.query(query, [email], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      const hashedPassword = results[0].password;
      const passwordMatch = await bcrypt.compare(password, hashedPassword);

      if (passwordMatch) {
        const vendor = results[0].vendor_firm;
        const userId = results[0].vendor_id;
        const email = results[0].email;
        const role = results[0].role;
        const address = results[0].address;
        const contact = results[0].phone
        
        const token = jwt.sign(
          {
            userName: results[0].vendor_firm,
            userId: results[0].vendor_id,
            email: results[0].email,
            role: 'VENDOR',
          },
          secretKey,
          { expiresIn: "9h" }
        );

        return { status: 200, token, userId, vendor, email,role,address, contact };
      } else {
        return { status: 401, message: "Invalid Credentials" };
      }
    }
    // else {
    //   return { status: 401, message: "Invalid Credentials" };
    // }
  } catch (error) {
    console.error("Error Executing Vendor Login", error);
    // return { status: 500, error: "Internal server error" };
  }
};

const isProtected = (token) => {
  if (!token) {
    return { status: 401, message: "Unauthorized: Token not provided" };
  }

  try {
    jwt.verify(token, secretKey, (err, decoded) => {
      if (err) {
        console.error("Error verifying token:", err);
        return { status: 401, message: "Invalid token", err };
      }
      console.log(decoded);
      const obj = {
        status: 200,
        message: "Access Granted",
        user: decoded,
      };
      return obj;
    });
  } catch (err) {
    console.error("Error verifying token:", err);
    return {
      status: 401,
      message: "Invalid Token Or Expired Token",
      error: err.message,
    };
  }
};

const loginCompanyUser = async (email, password) => {
  try {
    const query = "SELECT * FROM user u WHERE u.email = ?";
    const results = await new Promise((resolve, reject) => {
      con.query(query, [email], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (results.length > 0) {
      const hashedPassword = results[0].password;
      const passwordMatch = await bcrypt.compare(password, hashedPassword);

      if (passwordMatch) {
        const userName = results[0].firstname;
        const userId = results[0].user_id;
        const email = results[0].email;
        const role = results[0].role;

        const token = jwt.sign(
          {
            userName: userName,
            userId: userId,
            email: email,
            role: role,
          },
          secretKey,
          { expiresIn: "9h" }
        );

        return { status: 200, token, userId, userName, email, role };
      } else {
        return { status: 401, message: "Invalid Credentials" };
      }
    }
    // else {
    //   return { status: 401, message: "Invalid Credentials" };
    // }
  } catch (error) {
    console.error("Error Executing Company User Login", error);
  }
};

module.exports = {
  loginUser,
  isProtected,
  loginCompanyUser,
};
