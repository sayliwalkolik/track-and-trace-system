import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const authVendorLogin = async (email, password) => {
  try {
    const body = { email, password };
    const response = await axios.post(`${apiUrl}/auth/vendor`, body);
    console.log(response);
    if (response.status === 200) {
      return response.data.authConfig;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing auth service ", error);
  }
};

export const authCompanyLogin = async (email, password) => {
  try {
    const body = { email, password };
    const response = await axios.post(`${apiUrl}/auth/companyUser`, body);
    console.log(response);
    if (response.status === 200) {
      return response.data.authConfig;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing auth service ", error);
  }
};

// export const checkTokenExpiration = (token) => {
//   if (!token) {
//     return true;
//   }

//   try {
//     const decodedToken = jwtDecode(token);
//     console.log(decodedToken,'decodedt');
//     const currentTime = Date.now() / 1000; // Current time in seconds
//     return decodedToken.exp < currentTime;
//   } catch (error) {
//     console.error("Invalid token:", error);
//     return true;
//   }
// };