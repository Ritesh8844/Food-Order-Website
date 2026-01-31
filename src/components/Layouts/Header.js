import React, { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import "../../styles/HeaderStyle.css";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo/logo.png";
import { useCart } from "../Context/CartContext";

function Header() {
  const { cartCount } = useCart();
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50); // add sticky when scroll > 50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <Navbar
        collapseOnSelect
        expand="lg"
        className={sticky ? "navbar sticky" : "navbar"}
      >
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img src={Logo} alt="Logo" className="img-fluid" />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            className="ms-auto"
          />

          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="custom-nav">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className="custom-nav">
                About
              </Nav.Link>
              <Nav.Link as={Link} to="/menu" className="custom-nav">
                Our Menu
              </Nav.Link>
              <Nav.Link as={Link} to="/shop" className="custom-nav">
                Shop
              </Nav.Link>
              <Nav.Link as={Link} to="/blog" className="custom-nav">
                Blog
              </Nav.Link>
              <Nav.Link as={Link} to="/contact" className="custom-nav">
                Contact
              </Nav.Link>

              <Nav.Link as={Link} to="/">
                <div className="cart">
                  <i className="bi bi-bag fs-5"></i>
                  <em className="roundpoint">{cartCount}</em>
                </div>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;
