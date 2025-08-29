import React, { createContext, useContext } from 'react'


const DropDownContext = createContext();

export const DropDownProvider = ({ children }) => {

    const trainingEntries = [

        { name: 'Create New Entries', url: '/createTraining' },
        { name: 'History', url: '/trainingHistory' }
    ];


    const otherActivities = [
        { name: 'Create New Entries', url: '/createOtherActivity' },
        { name: 'History', url: '/modifyOtherActivity' }
    ];

    const researchPublication = [
        { name: 'Create New Entries', url: '/createResearch' },
        { name: 'History', url: '/modifyResearch' }
    ];

    const anyOtherActivities = [
        { name: 'Create New Entries', url: '/createAnyActivity' },
        { name: 'History', url: '/modifyAnyActivity' }
    ]
    const trainingEntries1 = trainingEntries.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));



    //  const generalInfo1 = generalInfo.map((item) => ({
    //     value: item.name,
    //     label: item.name,
    //     url: item.url,
    // }));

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

    const anyOtherActivities1 = anyOtherActivities.map((item) => ({
        value: item.name,
        label: item.name,
        url: item.url,
    }));

    return (
        <DropDownContext.Provider value={{ trainingEntries1, otherActivities1, researchPublication1, anyOtherActivities1 }}>
            {children}
        </DropDownContext.Provider>
    );
};
export const useDropdownOptions = () => useContext(DropDownContext);
