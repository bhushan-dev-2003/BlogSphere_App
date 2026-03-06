import { privateAxios } from "./helper";
import { myAxios } from "./helper";

export const createPost = (postData) => {
    console.log(postData);

  return privateAxios.post(
    `/api/users/${postData.userId}/categories/${postData.categoryId}/posts`,
    postData
  ).then(res => res.data);
};

//get all posts 

export const loadAllPosts=(pageNumber,pageSize)=>{
  return myAxios.get(`/api/posts?pageNumber=${pageNumber}&pageSize=${pageSize}&sorBy=addedDate&postDir=desc`
).then((response)=>response.data)
}

//load single post of given id

export const loadPost = (postId) => {
  return myAxios.get(`/api/posts/${postId}` )
    .then((response) => response.data)
}

//create Comment function
 export const createComment = (comment, postId) => {
  return privateAxios.post(`/api/comments/posts/${postId}`, comment);
};

//create uploadimage function
export const uploadPostImage = (image, postId) => {
  let formData = new FormData();
  formData.append("image", image);
  //api call 
  return privateAxios
    .post(`/api/posts/image/upload/${postId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((response) => response.data);
};

//get cateory wise posts function 
export const loadPostCategoryWise = (categoryId) => {
  return myAxios
    .get(`/api/categories/${categoryId}/posts`)
    .then(response => response.data);
};

//api cal
//get posts by user wise  function 
export const loadPostUserWise=(userId)=> {
  return myAxios.get(`/api/users/${userId}/posts`).then((res) => res.data);
}


//delete post function 
export const deletePostService=(postId)=> {
  return privateAxios.delete(`/api/posts/${postId}`).then((res) => res.data);
}



//update post
export function updatePost(post, postId) {
  console.log(post);
  return privateAxios.put(`/api/posts/${postId}`, post).then((resp) => resp.data);
}