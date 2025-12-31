import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getMSPs = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPs`, {
      headers: {
        authorization: token,
      },
    });
    console.log(response, "res");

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

export const getMSPByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPByVendor`, {
      headers: {
        authorization: token,
      },
      params: { vendorId },
    });
    console.log(response, "res");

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

export const getMSPByRFQ = async (rfqId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/msp/getMSPByRFQ`, {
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

export const addNewMSP = async (newMsp) => {
  try {
    const token = sessionStorage.getItem("token");
    const msp = {
      msp_file: newMsp.base64String,
    };

    console.log(newMsp, "msp");

    const response = await axios.post(`${apiUrl}/msp/addNewMSP`, msp, {
      headers: {
        authorization: token,
      },
    });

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
