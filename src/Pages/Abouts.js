import React from "react";
import { Container, Row, Col, Button } from "reactstrap";
import Base from "../Component/Base";

const About = () => {
  return (
    <Base> 
    <div className="about-section">
      <Container>

        {/* Hero Section */}
        <Row className="text-center mb-5">
          <Col>
            <h1 className="about-title">About Our Blogging Platform</h1>
            <p className="about-subtitle">
              A modern full-stack blogging application built using React and Spring Boot.
            </p>
          </Col>
        </Row>

        {/* Mission Section */}
        <Row className="align-items-center mb-5">
          <Col md="6">
            <h3>🎯 Our Mission</h3>
            <p>
              Our mission is to provide a secure, scalable, and user-friendly
              platform where users can share ideas, knowledge, and experiences
              through blogging. We focus on performance, clean architecture,
              and secure authentication.
            </p>
          </Col>

          <Col md="6">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="about"
              className="img-fluid"
            />
          </Col>
        </Row>

        {/* Features Section */}
        <Row className="text-center mb-5">
          <Col md="4">
            <div className="about-card">
              <h4>🔐 Secure</h4>
              <p>JWT Authentication with role-based access control.</p>
            </div>
          </Col>

          <Col md="4">
            <div className="about-card">
              <h4>⚡ Fast</h4>
              <p>Optimized REST APIs with Spring Boot backend.</p>
            </div>
          </Col>

          <Col md="4">
            <div className="about-card">
              <h4>📱 Responsive</h4>
              <p>Mobile-friendly design built using React and Bootstrap.</p>
            </div>
          </Col>
        </Row>

        {/* Call To Action */}
        <Row className="text-center">
          <Col>
            <Button color="primary" size="lg">
              Start Blogging Today 🚀
            </Button>
          </Col>
        </Row>

      </Container>
    </div>
    </Base>
  );
};

export default About;