import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const getMSPs = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPs`, {
      headers: {
        authorization: token,
      },
    });
    
    if (response.status === 200) {
      return response.data.msp;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getMSPByPOView = async (poId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPByPOView`, {
      headers: {
        authorization: token,
      },
      params : {
        poId : poId
      }
    });

    if (response?.status === 200) {
      return response?.data?.msp;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    return null;
  }
};

export const getMSPByPOUpdate = async (poId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPByPOUpdate`, {
      headers: {
        authorization: token,
      },
      params : {
        poId : poId
      }
    });

    if (response?.status === 200) {
      return response?.data?.msp;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    return null;
  }
};

export const getMSPByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPByVendor`, {
      headers: {
        authorization: token,
      },
      params : {
        vendorId : vendorId
      }
    });

    if (response?.status === 200) {
      return response?.data?.msp;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    return null;
  }
};

export const addNewMSP = async (msp) => {
  try {
    const token = sessionStorage.getItem("token");
    console.log(msp,'msp');
    
    const response = await axios.post(
      `${apiUrl}/msp/addNewMSP`,
      msp,
      {
        headers: {
          authorization: token,
        },
      }
    );

    if (response?.status === 201) {
      return response?.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    throw error;
  }
};

export const updateMSP = async (msp) => {
  try {
    const token = sessionStorage.getItem("token");
    console.log(msp,'msp');
    
    const response = await axios.post(
      `${apiUrl}/msp/updateMSP`,
      msp,
      {
        headers: {
          authorization: token,
        },
      }
    );

    console.log(response,'remsp');
    

    if (response?.status === 201) {
      return response?.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    throw error;
  }
};

export const getLogsByMSP = async (poId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/fetchLogsByMSP`, {
      headers: {
        authorization: token,
      },
      params : {
        poId : poId
      }
    });

    if (response?.status === 200) {
      return response?.data?.log;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    return null;
  }
};

export const chatBot = async (message) => {
  try {
    const token = sessionStorage.getItem("token");

    console.log(message);
    
    const response = await axios.post(
      `${apiUrl}/msp/chat`,
      message,
      {
        headers: {
          authorization: token,
        },
      }
    );

    if (response?.status === 200) {
      return response?.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    throw error;
  }
};