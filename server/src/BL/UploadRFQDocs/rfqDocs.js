const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { error } = require("console");
const mime = require('mime-types')

// const fileFilter = (req, file, cb) => {
//   // Only allow files with specific fieldnames.
//   const allowedFields = ['partDrawing']; // Add allowed fieldnames here.
  
//   if (allowedFields.includes(file.fieldname)) {
//     cb(null, true); // Accept the file
//   } else {
//     cb(null, false); // Reject the file (skip it)
//   }
// };
const fileFilter = (req, file, cb) => {
  // Validate file type (for example, accept only images or PDFs)
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'application/pdf'];
  
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true); // Accept the file
  } else {
    cb(null, false); // Reject the file
  }
};


const upload = multer({
  dest: "../../../",
  fileFilter: fileFilter,
}).array('file'); ;

const rfqFolder = path.join(__dirname,'../../../','RfqDocs');

if (!fs.existsSync(rfqFolder)) {
  fs.mkdirSync(rfqFolder, { recursive: true });
}

const addMaterial = async (materialInfo, files) => {
  try {
    const { quantity } = materialInfo;
    const savedPaths = [];

    for (const file of files) {
      const newFilePath = path.join(rfqFolder, file.originalname);
      //fs.renameSync(file.path, newFilePath);
      console.log(newFilePath,'newf', file.path);
      
      savedPaths.push(newFilePath);
    }

    const materialRecord = {
      quantity,
      partDrawing: savedPaths,
    };
    return materialRecord;
  } catch (error) {
    console.error("Error saving material:", error);
    throw error;
  }
};

const fetchPartDrawing = async (partDrawing) => {
  try {
    const files = partDrawing.split(",").map(file => file.trim());
    const accessedFiles = []; // To store the contents of accessed files
    const missingFiles = [];  // To store the missing file paths

    await Promise.all(
      files.map(async (file) => {
        const folder = path.join(__dirname,'../../../','RfqDocs','/')
        const fileName = file.replace(folder,"");
        
        const filePath = path.resolve(file); // Resolve the full path    
        try {
          await fs.promises.access(filePath, fs.constants.F_OK); // Check file existence
          const fileContent = await fs.promises.readFile(filePath); // Read file contents
          const fileType = mime.lookup(fileName); 
          accessedFiles.push({ fileName, content: fileContent, fileType }); // Store the content with path
        } catch (error) {
          console.log(error);
        }
      })
    );

    return accessedFiles; // Return accessed files and missing file paths
  } catch (error) {
    console.error("Error fetching part drawing:", error);
    throw error; // Re-throw error for higher-level handling
  }
};

module.exports = {
  upload,
  addMaterial,
  fetchPartDrawing
};
