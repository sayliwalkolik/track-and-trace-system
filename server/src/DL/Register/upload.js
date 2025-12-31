const multer = require('multer');
const path = require('path');

// Set storage engine
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: function(req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});

// Initialize upload
const upload = multer({
  storage: storage,
  fileFilter: function(req, file, cb) {
    // Allow all file types
    cb(null, true);
  }
}).single('additionalInfo');

module.exports = upload;
