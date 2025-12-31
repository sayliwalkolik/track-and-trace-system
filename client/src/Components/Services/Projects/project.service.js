import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL || "http://10.1.1.252:8085";

export const getProjects = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await axios.get(`${apiUrl}/project/getProjects`, {
        headers: {
          authorization: token,
        },
      });
  
      if (response?.status === 200) {
        return response?.data?.projects;
      } else {
        return null;
      }
    } catch (error) {
      console.log("Error executing product service", error);
      return null;
    }
  };