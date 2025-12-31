import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const vendorRegister = async (vendor) => {
  try {
    const formData = new FormData();
    for (const key in vendor) {
      if (key !== "file") {
        formData.append(key, vendor[key]);
      }
    }

    if (vendor.additionalInfo) {
      formData.append("file", vendor.file);
    }

    const response = await axios.post(`${apiUrl}/register/vendor`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing reg service", error);
    return null;
  }
};

export const companyUserRegister = async (user) => {
  try {
    const response = await axios.post(`${apiUrl}/register/companyUser`, user);

    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing reg service", error);
    return null;
  }
};
