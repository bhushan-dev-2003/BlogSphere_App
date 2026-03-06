// isLoggedin => check
export const isLoggedin = () => {
  const data = localStorage.getItem("resp");
  return data !== null;
};

// doLogin => save data to localStorage
export const doLogin = (response, next) => {
  localStorage.setItem("resp", JSON.stringify(response));
  next();
};

// doLogout => remove data from localStorage
export const doLogout = (next) => {
  localStorage.removeItem("resp");
  next();
};

// get current logged-in user details
export const getLoginUserDetails = () => {
  const data = localStorage.getItem("resp");

  if (!data) return null;

  const parsedData = JSON.parse(data);

  // Return only user object (NOT whole {token, user})
  return parsedData?.user || null;
};


export const getToken=()=>{

  if(isLoggedin())
  {
    return JSON.parse(localStorage.getItem("resp")).token
  }else{
    return null;
  }

 }
