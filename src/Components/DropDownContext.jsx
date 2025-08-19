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

    const otherActivities = [
         { name: 'Create Entries', url: '/createOtherActivity'},
        { name: 'Modify Entries', url: '/modifyOtherActivity'}
    ];

    const researchPublication = [
         { name: 'Create Entries', url: '/createReasearch'},
        { name: 'Modify Entries', url: '/modifyReasearch'}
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

    const otherActivities1 = otherActivities.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));

    const researchPublication1 = researchPublication.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));

    return (
        <DropDownContext.Provider value={{ trainingEntries1, generalInfo1, otherActivities1, researchPublication1 }}>
            {children}
        </DropDownContext.Provider>
    );
};
export const useDropdownOptions = () => useContext(DropDownContext);
  