import { useEffect, useState } from "react"
import { deletePostService, loadAllPosts } from "../Services/post-service"
import { Col, Container, Pagination, PaginationItem, PaginationLink, Row } from "reactstrap"
import Post from "./Post"
import { toast } from "react-toastify"
import InfiniteScroll from "react-infinite-scroll-component"

const  NewFeed=()=> {

   const [postContent, setPostContent] = useState({
    content: [],
    totalPages: 0,
    totalElements: 0,
    pageSize: 0,
    lastPage: false,
    pageNumber: 0
});


// useEffect(()=>{

//     //load all post from server

//     // loadAllPosts(0,5).then ((data)=>{
//     //     console.log(data)
//     //     setPostContent(data)
//     // }).catch(error=>{
//     // toast.error("error in loading posts")
//     // })

//     changePage(0)
// },[])

const changePage=(pageNumber=0,pageSize=5)=>{
  if (pageNumber > postContent.pageNumber && postContent.lastPage) {
    return;
}
if (pageNumber < postContent.pageNumber && postContent.pageNumber === 0) {
    return;
}
loadAllPosts(pageNumber,pageSize).then(data=>{
setPostContent(prev => ({
    content: [...prev.content, ...data.content],
    totalPages: data.TotalPages,
    totalElements: data.TotalElement,
    pageSize: data.PageSize,
    lastPage: data.LastPages,
    pageNumber: data.PageNumber
}));
    window.scroll(0,0)
    console.log(data)
}).catch(error=>{
    toast.error("error in loading posts")
})


}

// infinite scroll

const [currentPage,setCurrentPage]=useState(0)

   useEffect(() => {
        console.log("loading posts")
        console.log(currentPage)
        changePage(currentPage)

    }, [currentPage])


   const deletePost=(post) =>{
        //going to delete post
        console.log(post)

        deletePostService(post.postId).then(res => {
            console.log(res)
            toast.success("post is deleled..")

            let newPostContents = postContent.content.filter(p => p.postId != post.postId)
            setPostContent({ ...postContent, content: newPostContents })

        })
            .catch(error => {
                console.log(error)
                toast.error("error in deleting post")
            })
    }


    const changePageInfinite = () => {
        console.log("page chagned")
        setCurrentPage(currentPage + 1)

    }
 


return(

    <div className="containner-fluid">
        <Row>
            <Col md={

                {
                    size:12,   //col size(12) =total 12 
                    offset:1
                }
            }>
               <h1>Blogs Count ({postContent.totalElements})</h1> 

            <InfiniteScroll
                        dataLength={postContent.content.length}
                        next={changePageInfinite}
                        hasMore={!postContent.lastPage}                    
                        loader={<h4>Loading...</h4>}
                        endMessage={
                            <p style={{ textAlign: 'center' }}>
                                <b>Yay! You have seen it all</b>
                            </p>
                        }
                    >
                      
                        {
                             postContent.content.map((post) => (
                          <Post  deletePost={deletePost} key={post.postId} post={post} />
                             ))
                          }

                    </InfiniteScroll>
     

    {/* <Container>

 <Pagination className="mt-3" size="lg">
        
        <PaginationItem   onClick={()=>changePage(--postContent.PageNumber)}  disabled={postContent.PageNumber==0} >
          <PaginationLink previous >
            Previous
         </PaginationLink>
         </PaginationItem>

         {
              [...Array(postContent.TotalPages)].map((item,index)=>(
                
                <PaginationItem onClick={() => changePage(index)}  active={index==postContent.PageNumber} key={index}>
          <PaginationLink >
            {index+1}
         </PaginationLink>
         </PaginationItem>
                
                ))

         }

         <PaginationItem onClick={()=>changePage(++postContent.PageNumber)} disabled={postContent.LastPages}>
           <PaginationLink next >
            Next
           </PaginationLink>
         </PaginationItem>

 </Pagination>


    </Container> */}







            </Col>
        </Row>
    </div>
 
     )
}

export default NewFeed