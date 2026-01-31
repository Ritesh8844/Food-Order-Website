import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import "../../styles/HomeStyle.css";

function Contact() {
    return (
        <Layout>
            <div style={{ marginTop: "100px" }}>
                <Container>
                    <div className="text-center mb-5">
                        <h1>Contact Us</h1>
                        <p>We'd love to hear from you!</p>
                    </div>
                    <Row className="justify-content-center">
                        <Col md={8} lg={6}>
                            <Form>
                                <Form.Group className="mb-3" controlId="formName">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter your name" />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control type="email" placeholder="Enter email" />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formMessage">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control as="textarea" rows={5} placeholder="Your message" />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="btn_red w-100">
                                    Send Message
                                </Button>
                            </Form>
                        </Col>
                    </Row>
                </Container>
            </div>
        </Layout>
    );
}

export default Contact;
