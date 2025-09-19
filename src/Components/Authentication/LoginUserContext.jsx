import { createContext, useState, useEffect } from "react";

export const LoginUserContext = createContext();

export const LoginUserProvider = ({ children }) => {
  const [institute, setInstitute] = useState(null);

  // Load from localStorage on app start
  useEffect(() => {
    const savedInstitute = localStorage.getItem("selectedInstitute");
    if (savedInstitute) setInstitute(savedInstitute);
  }, []);

  // Keep localStorage in sync
  useEffect(() => {
    if (institute) {
      localStorage.setItem("selectedInstitute", institute);
    } else {
      localStorage.removeItem("selectedInstitute");
    }
  }, [institute]);

  return (
    <LoginUserContext.Provider value={{ institute, setInstitute }}>
      {children}
    </LoginUserContext.Provider>
  );
};
