const con = require("../../DB/databaseConCompany");

const getProducts = async () => {
    try {
      const query =
        "SELECT * from products";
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
          message: "Products fetched successfully",
          products: results,
        };
      } else {
        return { status: 204, message: "No Products Found" };
      }
    } catch (error) {
      console.error("Error executing getVendorInfo :", error);
    }
  };

  const addProducts = async (newProduct) => {
    try {
      const query =
        "INSERT into products(product_name,product_desc,UOM) VALUES(?,?,?)";
      const values = [newProduct?.productName,newProduct?.productDescription,newProduct?.UOM]
      const results = await new Promise((resolve, reject) => {
        con.query(query,values, (err, results) => {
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
          message: "New Products Added successfully",
          results,
        };
      } else {
        return { status: 422, message: "Missing required fields", results };
      }
    } catch (error) {
      console.error("Error executing product addition :", error);
    }
  };

  module.exports = {
    getProducts,addProducts
  }