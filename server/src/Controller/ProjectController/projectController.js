const express = require("express");
const router = express.Router();
const Projectservice = require("../../DL/Company/Project/projectDL");

router.get("/getProjects", async (req, res) => {
    try {
      const result = await Projectservice.getProjects();
  
      if (result.status === 200) {
        res.status(200).json({ message: result.message, projects: result.projects });
      } else {
        res.status(204).json({ message: result.message, projects: result.projects });
      }
    } catch (error) {
      console.error("Error fetching Projects :", error);
      res
        .status(500)
        .json({ message: "Internal Server Error during getting Projects" });
    }
  });

  router.post("/addProjects", async (req, res) => {
    try {
      const project  = req.body;  
      const result = await Projectservice.addProjects(project);
      if (result?.status === 201) {
        res.status(201).json({ message: result?.message });
      } else {
        res.status(422).json({ message: result?.message });
      }
    } catch (error) {
      console.error("Error fetching Products :", error);
      res
        .status(500)
        .json({ message: "Internal Server Error during getting projects" });
    }
  });
  
  module.exports = router;