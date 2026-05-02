import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Login
export const login = async () => {
  const res = await API.get("/auth/login");
  return res.data;
};

// 📂 Process folder
export const processFolder = async (session, folderId) => {
  const res = await API.post(
    `/process-folder?session=${session}`,
    {
      folder_id: folderId,
    }
  );
  return res.data;
};

// 💬 Chat
export const chat = async (session, question) => {
  const res = await API.post(
    `/chat?session=${session}`,
    {
      question: question,
    }
  );
  return res.data;
};

// 🔑 Get session from URL
export const getSession = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get("session");
};