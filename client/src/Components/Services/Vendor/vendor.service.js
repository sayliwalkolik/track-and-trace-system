import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const getVendorInfo = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/vendor/getVendorsInfo`, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data.vendor;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};

export const getNewlyRegisteredVendors = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/vendor/getNewlyRegisteredVendors`, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data.vendor;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};

export const getActiveVendors = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/vendor/getActiveVendors`, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data.vendor;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};

export const getRejectedVendors = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/vendor/getRejectedVendors`, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data.vendor;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};

export const acceptVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.put(
      `${apiUrl}/vendor/acceptVendor`,
      { vendorId: vendorId },
      {
        headers: {
          authorization: token,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};

export const rejectVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.put(
      `${apiUrl}/vendor/rejectVendor`,
      { vendorId: vendorId },
      {
        headers: {
          authorization: token,
        },
      }
    );
 
    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing vendor service", error);
    return null;
  }
};
