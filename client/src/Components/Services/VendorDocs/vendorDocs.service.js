import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const addNewVendorDocs = async (poDocs) => {
  try {
    const token = sessionStorage.getItem("token");
    
    const response = await axios.post(
      `${apiUrl}/docs/addNewVendorDocs`,
      poDocs,
      {
        headers: {
          authorization: token,
        },
      }
    );

    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Vendor Docs service", error);
    return null;
  }
};

export const getVendorDocs = async (poId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/docs/getVendorDocs`, {
      headers: {
        authorization: token,
      },
      params: { poId }
    }); 
    
    if (response.status === 200) {
      return response.data.docs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};

export const getLocationName = async (lat, lon) => {
  try {
    console.log(lat,lon);
    
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
    );
    console.log(response);
    
    const data = await response.json();
    return data.display_name || "Unknown Location";
  } catch (error) {
    console.error("Error fetching location name:", error);
    return "Unknown Location";
  }
};