import { Card, CardBody, CardHeader, Container, FormGroup, Label,Input, Form, Row, Col, Button } from "reactstrap";
import Base from "../Component/Base";
import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { loginUser } from "../Services/user-service";
import {doLogin} from "../Auth/index"
import { useNavigate } from "react-router-dom";
import userContext from "../context/userContext";

const Login=()=>{

  const userContextData=useContext(userContext)

const navigate=useNavigate()//redirect karne ke liye // agar banda login ho raha hai to direct redirect ho jayega dashboard component 

 const [loginDetail, setLoginDetail] = useState({
  email: "",
  password: ""
});


const handleChange = (event, field) => {
  setLoginDetail({
    ...loginDetail,
    [field]: event.target.value
  });
};

  const resetLoginForm=()=>{
        setLoginDetail({
          email:"",
          password:""
        })

  }
const handleFormSubmit = (event) => {
  event.preventDefault();

  console.log(loginDetail)

  if((loginDetail.email ==='') || (loginDetail.password ==='') )
    {

      toast.error("username and password is required !!")
      return;
    } 

    //submit dtata to the server to generate token 

      // API Call
  loginUser(loginDetail)
    .then((response) => {

      console.log("Login successful");
      console.log(response);
       
      //login detail save local storage 
      doLogin(response,()=>
      {
        console.log("login detail is saved to localstorage")

        //redirect to user dashoboard page 

            userContextData.setUser({
            data: response.user,
            login: true,
          });
                  navigate("/user/dashboard")


      })

      // ✅ Store JWT Token
      // localStorage.setItem("token", response.token);
      // localStorage.setItem("user", JSON.stringify(response.user));
      toast.success("Login successful!");
       
 

      // 👉 redirect karna ho to:
      // navigate("/dashboard");

    })
    .catch((error) => {

      console.log("Login error:", error);

      if (error.response) {

        if (error.response.status === 401) {
          toast.error("Invalid Email or Password!");
        } else if (error.response.status === 400) {
          toast.error("Validation error!");
        } else {
          toast.error("Server error!");
        }

      } else {
        toast.error("Network error!");
      }

     })


}
 
return(
    <Base> 
 
 <Container>
 <Row className="mt-4">
    <Col sm={{size:6,offset:3}}>
    <Card color="dark" inverse>
<CardHeader>
<h3>Login Here !!</h3>
</CardHeader>

<CardBody>
<Form onSubmit={handleFormSubmit}>

{/* Email Feild */}

<FormGroup>
<Label for="email"> Enter email</Label>

<Input type="email" placeholder="enter email" 
id="email" 
value={loginDetail.email}//form binding 
onChange={(e)=>handleChange(e,'email')}

 />


</FormGroup>

{/* Password Feild */}

<FormGroup>
<Label for="password"> Enter password</Label>

<Input type="password" placeholder="enter password" id="password" 
value={loginDetail.password}//form binding 
onChange={(e)=>handleChange(e,'password')}
 />

</FormGroup>

 <Container className="text-center">
   <Button color="light" outline >
     Login
   </Button>

   <Button  onClick={resetLoginForm} color="primary" outline className="ms-2" >
     Reset
   </Button>

 </Container>


</Form>
</CardBody>
    </Card>
    </Col>
    </Row>  
 </Container>


 </Base>
     
)
};

export default Login;