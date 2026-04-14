import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.cosmos.bluesoft.com.br",
  headers: {
    "X-Cosmos-Token": "fwixQSoGF2A_TGepB1E9Mw",
  },
});
