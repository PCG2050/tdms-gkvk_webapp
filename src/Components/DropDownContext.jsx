import React, { createContext, useContext} from 'react'


const DropDownContext = createContext();

export const DropDownProvider = ({children}) => {

    const trainingEntries = [
        { name: 'Create Entries', url: '/createTrainig'},
        { name: 'Modify Entries', url: '/modifyTraining'}
    ];

    const generalInfo = [
        { name: 'Create Entries', url: '/createGeneral'},
        { name: 'Modify Entries', url: '/modifyGeneral'}
    ];

    // const entryOptions = trainingEntries.map((item) => ({
    //     value: item.name,
    //     label: item.name,
    //     url: item.url,
    // }));

    return (
        <DropDownContext.Provider value={{ trainingEntries, generalInfo }}>
            {children}
        </DropDownContext.Provider>
    );
};
export const useDropdownOptions = () => useContext(DropDownContext);
  