import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const api = axios.create({
 baseURL: process.env.INYO_BASE_URL,
 headers: {
  "x-api-key": process.env.INYO_API_KEY,
  "Content-Type": "application/json"
 }
});

class InyoService {

 async createQuote(data) {
  const response = await api.post("/quotes", data);
  return response.data;
 }

 async createTransaction(data) {
  const response = await api.post("/transactions", data);
  return response.data;
 }

}

export default new InyoService();
