import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getPOs = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOs`, {
      headers: {
        authorization: token,
      },
    });
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getPOByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOByVendor`, {
      headers: {
        authorization: token,
      },
      params: { vendorId },
    });
    console.log(response,'res');
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getPOByRFQ = async (rfqId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOByRFQ`, {
      headers: {
        authorization: token,
      },
      params: { rfqId },
    });
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const addNewPO = async (purchaseOrder) => {
  try {
    const token = sessionStorage.getItem("token");
    const PO = {
      quotation_id: purchaseOrder?.quotation_id,
      terms: purchaseOrder?.terms || 'NA',
      taxes: purchaseOrder?.taxes || 0, 
      discount: purchaseOrder?.discount || 0,
      po_date: purchaseOrder?.poDate,
      total_amount: purchaseOrder?.totalAmt,
      final_unit_price : purchaseOrder?.finalUnitPrice,
      final_quantity : purchaseOrder?.finalQuantity,
      po_file : purchaseOrder?.po,
      final_total : purchaseOrder?.finalTotalPrice,
      po_no : purchaseOrder?.poNo
    };    

    console.log(PO,'po');
    
    
    const response = await axios.post(
      `${apiUrl}/po/addNewPO`,
      PO,
      {
        headers: {
          authorization: token,
        },
      }
    );

    console.log(response); 
    
    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing PO service", error);
    return null;
  }
};

export const getPOStatus = async (vendorId,role) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOStatus`, {
      headers: {
        authorization: token,
      },
      params: { vendorId,role }
    }); 
    
    if (response.status === 200) {
      return response.data.RFQs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};

export const getPOShipStatus = async (vendorId,role) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOShipStatus`, {
      headers: {
        authorization: token,
      },
      params: { vendorId,role }
    }); 
    
    if (response.status === 200) {
      return response.data.RFQs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};

export const getPOInspectionStatus = async (vendorId,role) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/po/getPOInspectionStatus`, {
      headers: {
        authorization: token,
      },
      params: { vendorId,role }
    }); 
    
    if (response.status === 200) {
      return response.data.RFQs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};