import React from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from "reactstrap";
import Base from "../Component/Base";

const Services = () => {
  const services = [
    {
      title: "Content Publishing",
      description:
        "Create, edit and manage blog posts using a rich text editor with category and tag support."
    },
    {
      title: "User Authentication",
      description:
        "Secure login and registration system using JWT authentication and role-based access."
    },
    {
      title: "Category Management",
      description:
        "Organize blogs by categories and filter posts based on user or topic."
    },
    {
      title: "Admin Dashboard",
      description:
        "Admin can manage users, delete posts, and monitor platform activity."
    },
    {
      title: "Secure REST APIs",
      description:
        "Spring Boot based REST APIs with validation, exception handling and interceptor support."
    },
    {
      title: "Responsive UI",
      description:
        "Mobile-friendly modern interface built using React and Bootstrap."
    }
  ];

  return (
    <Base> 
    <Container className="mt-5">
      <h2 className="text-center mb-4">Our Services</h2>
      <Row>
        {services.map((service, index) => (
          <Col md="4" sm="6" xs="12" key={index} className="mb-4">
            <Card className="shadow h-100">
              <CardBody>
                <CardTitle tag="h5">{service.title}</CardTitle>
                <CardText>{service.description}</CardText>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    </Base>
  );
};

export default Services;