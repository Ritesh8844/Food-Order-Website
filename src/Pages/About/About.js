import React from "react";
import Layout from "../../components/Layouts/Layout";
import Section2 from "../Home/Section2";
import "../../styles/HomeStyle.css"; // Reuse home styles for sections

function About() {
    return (
        <Layout>
            <div style={{ marginTop: "100px" }}> {/* Add margin for fixed header */}
                <Section2 />
            </div>
        </Layout>
    );
}

export default About;
