const express = require("express");
const app = express();
const cors = require("cors");
const authController = require("./src/Controller/AuthController/authcontroller");
const regController = require("./src/Controller/RegisterController/registerController");
const vendorController = require("./src/Controller/VendorController/vendorController");
const productController = require("./src/Controller/ProductController/productController");
const projectController = require("./src/Controller/ProjectController/projectController");
const rfqController = require("./src/Controller/RFQController/rfqController");
const quotationController = require("./src/Controller/QuotationController/quotationController");
const purchaseController = require("./src/Controller/PurchaseController/purchaseController");
const acknowledgementController = require("./src/Controller/AcknowledgementController/acknowledgementController");
const mspController = require("./src/Controller/MSPController/mspController");
const shipController = require("./src/Controller/ShippingController/shippingController");
const conferenceController = require("./src/Controller/ConferenceController/conferenceController");
const docsController = require("./src/Controller/VendorDocsController/vendorDocsController");
const authorization = require("./src/DL/Auth/authorization");
const bodyParser = require('body-parser');

app.use(bodyParser.json({ limit: '50mb' }));

// Increase limit for URL-encoded payload
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

app.use("/auth", authController);
app.use("/register", regController);
app.use(
  "/vendor",
  authorization.verifyToken,
  authorization.checkRole(["ADMIN"]),
  vendorController
);
app.use(
  "/product",
  authorization.verifyToken,
  authorization.checkRole(["ADMIN"]),
  productController
);
app.use(
  "/project",
  authorization.verifyToken,
  authorization.checkRole(["ADMIN"]),
  projectController
);
app.use(
  "/rfq",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  rfqController
);
app.use(
  "/quotation",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  quotationController
);
app.use(
  "/po",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  purchaseController
);
app.use(
  "/acknowledgement",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  acknowledgementController
);

app.use(
  "/docs",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  docsController
);


app.use(
  "/msp",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  mspController
);

app.use(
  "/shipping",
  authorization.verifyToken,
  authorization.checkRole(["VENDOR","ADMIN"]),
  shipController
);

app.use(
  "/zoom",
  authorization.verifyToken,
  authorization.checkRole(["ADMIN"]),
  conferenceController
);

const port = 8085;
app.listen(port, () => {
  console.log(`server running on http://10.1.8.195:${port}`);
});
