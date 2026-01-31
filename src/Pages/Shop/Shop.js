import React from "react";
import Layout from "../../components/Layouts/Layout";
import Section3 from "../Home/Section3";
import Section4 from "../Home/Section4";
import "../../styles/HomeStyle.css";

function Shop() {
    return (
        <Layout>
            <div style={{ marginTop: "100px" }}>
                <div className="text-center mb-5">
                    <h1>Our Shop</h1>
                    <p>Order your favorite burgers online!</p>
                </div>
                <Section3 />
                <Section4 />
            </div>
        </Layout>
    );
}

export default Shop;
