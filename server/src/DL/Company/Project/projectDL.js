const con = require("../../DB/databaseConCompany");

const getProjects = async () => {
    try {
      const query =
        "SELECT * from projects";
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
          message: "Projects fetched successfully",
          projects: results,
        };
      } else {
        return { status: 204, message: "No Projects Found" };
      }
    } catch (error) {
      console.error("Error executing getProjectsInfo :", error);
    }
  };

  // const addProjects = async (projectName) => {
  //   try {
  //     const query =
  //       "INSERT INTO projects (project_name) VALUES ($1)";
  //     const values = [projectName]
  //     const results = await new Promise((resolve, reject) => {
  //       con.query(query,values, (err, results) => {
  //         if (err) {
  //           reject(err);
  //         } else {
  //           resolve(results);
  //         }
  //       });
  //     });
  
  //     if (results.affectedRows > 0) {
  //       return {
  //         status: 201,
  //         message: "New Projects Added successfully",
  //         results,
  //       };
  //     } else {
  //       return { status: 422, message: "Missing required fields", results };
  //     }
  //   } catch (error) {
  //     console.error("Error executing project addition :", error);
  //   }
  // };

  const addProjects = async (project) => {
    try {      
      const query = "INSERT INTO projects (project_name,client_name,client_address,client_contact,client_email) VALUES (?,?,?,?,?)";
      const values = [project?.projectName,project?.name,project?.address,project?.contact,project?.email];
  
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
          message: "New Project Added successfully",
          results,
        };
      } else {
        return { status: 422, message: "Missing required fields", results };
      }
    } catch (error) {
      console.error("Error executing project addition:", error);
      return { status: 500, message: "Internal Server Error", error };
    }
  };
  

  module.exports = {
    getProjects,
    addProjects
  }