import React, { createContext, useContext} from 'react'


const DropDownContext = createContext();

export const DropDownProvider = ({children}) => {

    const trainingEntries = [
        
        { name: 'Create New Entries', url: '/createTraining'},
        { name: 'History', url: '/trainingHistory'}
    ];

    const generalInfo = [
        { name: 'Create New Entries', url: '/createGeneral'},
        { name: 'History', url: '/modifyGeneral'}
    ];

    const otherActivities = [
         { name: 'Create New Entries', url: '/createOtherActivity'},
        { name: 'History', url: '/modifyOtherActivity'}
    ];

    const researchPublication = [
         { name: 'Create New Entries', url: '/createReasearch'},
        { name: 'History', url: '/modifyReasearch'}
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
  