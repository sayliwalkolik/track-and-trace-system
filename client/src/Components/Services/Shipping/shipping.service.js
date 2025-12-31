import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getShippings = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/shipping/getShippings`, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data.shipping;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing shipment service", error);
    return null;
  }
};

export const getShippingByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/shipping/getShippingByVendor`, {
      headers: {
        authorization: token,
      },
      params: { vendorId },
    });

    console.log(response);
    

    if (response.status === 200) {
      return response.data.shipping;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getShippingByRFQId = async (rfqId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/shipping/getShippingByRFQ`, {
      headers: {
        authorization: token,
      },
      params: { rfqId },
    });

    if (response.status === 200) {
      return response.data.shipping;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const addNewShipping = async (shipment) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.post(`${apiUrl}/shipping/addNewShipping`, shipment, {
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
    console.log("Error executing Shipment service", error);
    return null;
  }
};
