import React, { useState } from "react";
import { Container, Row, Col, Table, Button } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import { useCart } from "../../components/Context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/HomeStyle.css";

function OrderDetails() {
    const { cartItems, clearCart, removeFromCart } = useCart();
    const navigate = useNavigate();
    const [orderPlaced, setOrderPlaced] = useState(false);

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * (item.quantity || 1),
        0
    );

    const checkoutHandler = () => {
        clearCart();
        setOrderPlaced(true);
        // alert("Thanks for your order!"); // Removed alert
        // navigate("/"); // Removed redirect
    };

    return (
        <Layout>
            <div style={{ marginTop: "100px", minHeight: "60vh" }}>
                <Container>
                    {orderPlaced ? (
                        <div className="text-center py-5">
                            <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "5rem" }}></i>
                            <h2 className="mt-3">Thank You for Your Order!</h2>
                            <p className="lead">Your delicious food is being prepared.</p>
                            <Link to="/" className="btn btn_red mt-3">
                                Back to Home
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-5">
                                <h1>Your Order</h1>
                            </div>
                            {cartItems.length === 0 ? (
                                <div className="text-center">
                                    <h4>Your cart is empty.</h4>
                                    <Link to="/menu" className="btn btn_red mt-3">
                                        Go to Menu
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <Row className="justify-content-center">
                                        <Col lg={10}>
                                            <Table responsive striped bordered hover>
                                                <thead>
                                                    <tr>
                                                        <th>Image</th>
                                                        <th>Item</th>
                                                        <th>Price</th>
                                                        <th>Quantity</th>
                                                        <th>Total</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {cartItems.map((item) => (
                                                        <tr key={item.id} className="align-middle">
                                                            <td>
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.title}
                                                                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                                                />
                                                            </td>
                                                            <td>{item.title}</td>
                                                            <td>₹{item.price}</td>
                                                            <td>{item.quantity || 1}</td>
                                                            <td>₹{(item.price * (item.quantity || 1)).toFixed(2)}</td>
                                                            <td>
                                                                <Button
                                                                    variant="danger"
                                                                    size="sm"
                                                                    onClick={() => removeFromCart(item.id)}
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </Col>
                                    </Row>
                                    <Row className="justify-content-center mt-4 mb-5">
                                        <Col lg={6} className="text-end">
                                            <h3>Grand Total: ₹{totalPrice.toFixed(2)}</h3>
                                            <div className="mt-3">
                                                <Button variant="outline-dark" className="me-2" onClick={clearCart}>
                                                    Clear Cart
                                                </Button>
                                                <Button className="btn_red" onClick={checkoutHandler}>Checkout</Button>
                                            </div>
                                        </Col>
                                    </Row>
                                </>
                            )}
                        </>
                    )}
                </Container>
            </div>
        </Layout>
    );
}

export default OrderDetails;
