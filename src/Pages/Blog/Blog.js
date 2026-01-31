import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import "../../styles/HomeStyle.css";

function Blog() {
    const posts = [
        {
            id: 1,
            title: "The Secret to the Perfect Burger",
            date: "January 15, 2024",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Why Our Cheese Fries Are the Best",
            date: "February 2, 2024",
            content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            image: "https://images.unsplash.com/photo-1518013431117-e863267909f2?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Top 5 Drinks to Pair with Your Meal",
            date: "March 10, 2024",
            content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
            image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    return (
        <Layout>
            <div style={{ marginTop: "100px" }}>
                <Container>
                    <div className="text-center mb-5">
                        <h1>Latest News</h1>
                        <p>Read our blog for the latest updates and food tips.</p>
                    </div>
                    <Row>
                        {posts.map((post) => (
                            <Col md={4} key={post.id} className="mb-4">
                                <Card>
                                    <Card.Img variant="top" src={post.image} style={{ height: "200px", objectFit: "cover" }} />
                                    <Card.Body>
                                        <Card.Title>{post.title}</Card.Title>
                                        <Card.Subtitle className="mb-2 text-muted">{post.date}</Card.Subtitle>
                                        <Card.Text>
                                            {post.content}
                                        </Card.Text>
                                        <Card.Link href="#" className="btn btn_red text-white">Read More</Card.Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>
        </Layout>
    );
}

export default Blog;
