import axios from "axios";

const backend_url = axios.create({
  baseURL: "http://localhost:3000/api/v1/notesapp",
  headers: {
    "Content-Type": "application/json",
  },
});

export default backend_url;
