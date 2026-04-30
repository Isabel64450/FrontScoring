import axios from "axios";

const API_URL = "http://127.0.0.1:5000/predict";

export const getPrediction = async (data: any) => {
  const response = await axios.post(API_URL, data,{
    headers: {
    "Content-Type": "application/json",
  },
  });
   console.log("API RESPONSE:", response.data);
  return response.data;
};