import React, { createContext, useState} from 'react'

export const UserNameContext = createContext();

export const UserProvider = ({children}) => {
    const [userDetails, setUserDetails] = useState({
        username: "",
        phone:"",
        email:"",
        image:null,
    });

    return(
        <UserNameContext.Provider value={{ userDetails, setUserDetails}}>
            {children}
        </UserNameContext.Provider>
    )
};
