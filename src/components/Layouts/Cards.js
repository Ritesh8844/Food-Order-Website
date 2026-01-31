import React from "react";
import { Col, Card, Button } from "react-bootstrap";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

function Cards({ image, rating, price, paragraph, title, renderRatingIcons, id }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({ id, title, price, image }); // Pass item details
    navigate("/order");
  };

  return (
    <Col sm={6} lg={4} xl={3} className="mb-4">
      <Card className="overflow-hidden">
        <div className="overflow-hidden">
          <Card.Img variant="top" src={image} />
        </div>

        <Card.Body>
          <div className="d-flex align-items-center justify-content-between">
            <div className="item_rating">
              {renderRatingIcons && renderRatingIcons(rating)}
            </div>
            <div className="wishlist">
              <i className="bi bi-heart"></i>
            </div>
          </div>

          <Card.Title>{title}</Card.Title>
          <Card.Text>{paragraph}</Card.Text>

          <div className="d-flex align-items-center justify-content-between">
            <div className="menu_price">
              <h5 className="mb-0">₹{price}</h5>
            </div>
            <div className="add_to_card">
              <Button className="btn btn_red" onClick={handleAddToCart}>
                <i className="bi bi-bag me-2"></i> Add to cart
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Cards;
