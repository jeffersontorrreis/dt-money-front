import React, { createContext, useContext, useState, ReactNode } from "react"

export const AuthContext = createContext({})

type AuthProviderProps = {
    children: ReactNode
}

function AuthProvider({children}: AuthProviderProps){

    const [user, setUser] = useState({
        name: "John Doe",
    })

    return (
        <AuthContext.Provider value={{user}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider