import { createContext, useState } from "react";
import MySnackbar from "../component/Mysnakbar"; // ✅ اسم صحيح

// إنشاء الـ Context
export const contextsnakbar = createContext({});

// الـ Provider
export const SnackbarProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function ShowSnakbar(mess) {
    setOpen(true);
    setMessage(mess);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <contextsnakbar.Provider value={{ ShowSnakbar }}>
      <MySnackbar open={open} message={message} /> {/* ✅ اسم صحيح */}
      {children}
    </contextsnakbar.Provider>
  );
};