import React from "react";
import Layout from "../../components/Layouts/Layout";
import Section3 from "../Home/Section3";
import "../../styles/HomeStyle.css";

function Menu() {
    return (
        <Layout>
            <div style={{ marginTop: "100px" }}>
                <Section3 />
            </div>
        </Layout>
    );
}

export default Menu;
