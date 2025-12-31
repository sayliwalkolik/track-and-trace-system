import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const getProducts = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/product/getProducts`, {
      headers: {
        authorization: token,
      },
    });

    if (response?.status === 200) {
      return response?.data?.products;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing product service", error);
    return null;
  }
};

export const addProducts = async (newProduct) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.post(
      `${apiUrl}/product/addProducts`,
      newProduct,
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
