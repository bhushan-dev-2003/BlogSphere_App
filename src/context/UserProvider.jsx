import { useEffect, useState } from "react"
import userContext from "./userContext"
import { getLoginUserDetails, isLoggedin } from "../Auth"

const UserProvider=({children})=>{

   const [user,setUser]=useState({

        data:{},
        login:false
    })

     useEffect(() => {
        setUser({
            data: getLoginUserDetails(),
            login: isLoggedin()
        })
    }, [])
    

    // useEffect(()=>{

    //     setUser({
    //         name:"ankit tiwari"
    //     })
    // },[])
    
return (
    <userContext.Provider value={{user,setUser}}>

        {children}
    </userContext.Provider>
)
}

export default UserProvider