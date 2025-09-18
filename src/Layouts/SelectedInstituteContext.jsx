// SelectedInstituteContext.jsx
import React, { createContext, useState } from "react";

export const SelectedInstituteContext = createContext();

export const SelectedInstituteProvider = ({ children }) => {
    const [selectedInstitute, setSelectedInstitute] = useState(null);

    return (
        <SelectedInstituteContext.Provider value={{ selectedInstitute, setSelectedInstitute }}>
            {children}
        </SelectedInstituteContext.Provider>
    );
};
