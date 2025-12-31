import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getAcknowledgements = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/acknowledgement/getAcknowledgements`, {
      headers: {
        authorization: token,
      },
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

export const getAcknowledgementByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/acknowledgement/getAcknowledgementByVendor`, {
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
    const response = await axios.get(`${apiUrl}/acknowledgement/getAcknowledgementByRFQ`, {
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
      po_id: purchaseOrder?.po_id,
    };    
    
    const response = await axios.post(
      `${apiUrl}/acknowledgement/addNewAcknowledgement`,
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
