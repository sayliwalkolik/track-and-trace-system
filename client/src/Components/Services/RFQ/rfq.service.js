import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getRFQs = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/rfq/getRFQs`, {
      headers: {
        authorization: token,
      },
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

export const getRFQsByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/rfq/getRFQsByVendor`, {
      headers: {
        authorization: token,
      },
      params: { vendorId }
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

export const addNewRFQ = async (RFQ) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.post(`${apiUrl}/rfq/addNewRFQ`,RFQ,{
      headers: {
        authorization: token,
      },
    });
    
    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};

export const getRFQStatus = async (vendorId,role) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/rfq/getRFQStatus`, {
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

export const getRFQInsights = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/rfq/getRFQInsights`, {
      headers: {
        authorization: token,
      },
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