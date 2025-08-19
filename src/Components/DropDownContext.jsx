import React, { createContext, useContext} from 'react'


const DropDownContext = createContext();

export const DropDownProvider = ({children}) => {

    const trainingEntries = [
        { name: 'Create Entries', url: '/createTraining'},
        { name: 'Modify Entries', url: '/modifyTraining'}
    ];

    const generalInfo = [
        { name: 'Create Entries', url: '/createGeneral'},
        { name: 'Modify Entries', url: '/modifyGeneral'}
    ];

    const trainingEntries1 = trainingEntries.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));

     const generalInfo1 = generalInfo.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));

    return (
        <DropDownContext.Provider value={{ trainingEntries1, generalInfo1 }}>
            {children}
        </DropDownContext.Provider>
    );
};
export const useDropdownOptions = () => useContext(DropDownContext);
  