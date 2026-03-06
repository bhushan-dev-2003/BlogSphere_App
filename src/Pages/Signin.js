import {
  Card,
  CardBody,
  CardHeader,
  Container,
  FormGroup,
  Input,
  Label,
  Form,
  Button,
  Row,
  Col,
  FormFeedback
} from "reactstrap";

import Base from "../Component/Base";
import { useState } from "react";
import { Signup } from "../Services/user-service";
import { toast } from "react-toastify";

const Signin = () => {

  // ===================== State =====================
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    about: ""
  });

  const [error, setError] = useState({
    errors: {},
    isError: false
  });

  // ===================== Handle Change =====================
  const handleChange = (event, field) => {
    setData({
      ...data,
      [field]: event.target.value
    });
  };

  // ===================== Reset Form =====================
  const resetData = () => {
    setData({
      name: "",
      email: "",
      password: "",
      about: ""
    });

    setError({
      errors: {},
      isError: false
    });
  };

  // ===================== Submit Form =====================
  const submitForm = (event) => {
    event.preventDefault();

    // if(error.isError)
    // {
    //   toast.error("Form data is  invalid,correct all detail then submit")
    //   return;
    // }


    Signup(data)
      .then((res) => {
        toast.success("User registered successfully! ID: " + res.id);

        setData({
          name: "",
          email: "",
          password: "",
          about: ""
        });

        setError({
          errors: {},
          isError: false
        });
      })
   .catch((err) => {
  if (err.response && err.response.data) {
    setError({
      errors: err.response.data,
      isError: true
    });
  } else {
    toast.error("Something went wrong!");
  }
});
  };

  return (
    <Base>
      <Container>
        <Row className="mt-4">
          <Col sm={{ size: 6, offset: 3 }}>
            <Card color="dark" inverse>
              <CardHeader>
                Fill Information to Register !!
              </CardHeader>

              <CardBody>
                <Form onSubmit={submitForm}>

                  {/* Name */}
                  <FormGroup>
                    <Label for="name">Enter Name</Label>
                    <Input
                      type="text"
                      id="name"
                      placeholder="Enter here"
                      value={data.name}//Binding ke liye (usestate name hai uske sath)
                      onChange={(e) => handleChange(e, "name")}
                      invalid={error.errors?.name ? true : false}
                    />
                    <FormFeedback>
                      {error.errors?.name}
                    </FormFeedback>
                  </FormGroup>

                  {/* Email */}
                  <FormGroup>
                    <Label for="email">Enter Email</Label>
                    <Input
                      type="email"
                      id="email"
                      placeholder="Enter email"
                      value={data.email}
                      onChange={(e) => handleChange(e, "email")}
                      invalid={error.errors?.email ? true : false}
                    />
                    <FormFeedback>
                      {error.errors?.email}
                    </FormFeedback>
                  </FormGroup>

                  {/* Password */}
                  <FormGroup>
                    <Label for="password">Enter Password</Label>
                    <Input
                      type="password"
                      id="password"
                      placeholder="Enter password"
                      value={data.password}
                      onChange={(e) => handleChange(e, "password")}
                      invalid={error.errors?.password ? true : false}
                    />
                    <FormFeedback>
                      {error.errors?.password}
                    </FormFeedback>
                  </FormGroup>

                  {/* About */}
                  <FormGroup>
                    <Label for="about">About</Label>
                    <Input
                      type="textarea"
                      id="about"
                      style={{ height: "150px" }}
                      value={data.about}
                      onChange={(e) => handleChange(e, "about")}
                      invalid={error.errors?.about ? true : false}
                    />
                    <FormFeedback>
                      {error.errors?.about}
                    </FormFeedback>
                  </FormGroup>

                  <Container className="text-center">
                    <Button outline color="light">
                      Register
                    </Button>
                    <Button
                      outline
                      color="light"
                      type="button"
                      onClick={resetData}
                      className="ms-2"
                    >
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
  );
};

export default Signin;