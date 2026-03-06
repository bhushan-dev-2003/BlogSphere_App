import React from "react";
import { Outlet,Navigate } from "react-router-dom";
import  {isLoggedin} from "../Auth/index"

const Privateroutes =()=>{

//  if(isLoggedin())
// {
//     return <Outlet/>
// }else{
//      return <Navigate to={"/login"}/>;
// }


return isLoggedin() ? <Outlet/> : <Navigate to={"/login"} />

}

export default Privateroutes;