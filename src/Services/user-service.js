import { myAxios, privateAxios } from "./helper";

export const Signup=(user)=>{

    return myAxios.post('/auth/register',user)
    .then((response)=>response.data)

};

export const loginUser=(loginDetail)=>{

    return myAxios.post('/auth/login',loginDetail)
    .then((response)=>response.data)

};

//get user function by user id
export const getUser = (userId) => {
  return myAxios.get(`/api/users/${userId}`).then((resp) => resp.data);
};


//update user by user id

export const updateUser = (user, userId) => {
  return privateAxios.put(`/api/users/${userId}`, user)
    .then(response => response.data)
}





