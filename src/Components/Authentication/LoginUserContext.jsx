import { createContext, useState, useEffect } from "react";

export const LoginUserContext = createContext();

export const LoginUserProvider = ({ children }) => {
  const [unitName, setUnitName] = useState(null);
const [redirectPath, setRedirectPath] = useState("/mainLayout");
  // Load from localStorage on app start
  useEffect(() => {
    const savedUnitName = localStorage.getItem("unitName");
    if (savedUnitName) setUnitName(savedUnitName);
  }, []);

  // Keep localStorage in sync
  useEffect(() => {
    if (unitName) {
      localStorage.setItem("unitName", unitName);
    } else {
      localStorage.removeItem("unitName");
    }
  }, [unitName]);

  return (
    <LoginUserContext.Provider value={{ unitName, setUnitName, redirectPath, setRedirectPath }}>
      {children}
    </LoginUserContext.Provider>
  );
};