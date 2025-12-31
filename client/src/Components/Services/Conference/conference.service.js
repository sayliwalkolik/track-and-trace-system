import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const createMeeting = async (meetingConfig) => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await axios.post(`${apiUrl}/zoom/create-meeting`, meetingConfig, {
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing PO service", error);
    return null;
  }
};

export const getMeetings = async () => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await axios.get(`${apiUrl}/zoom/list-meetings`,{
      headers: {
        authorization: token,
      },
    });

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing PO service", error);
    return null;
  }
};

