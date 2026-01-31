import React from "react";
import Layout from "../../components/Layouts/Layout";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import "../../styles/HomeStyle.css";
function Home() {
  return (
    <>
      <Layout>
        {/* home section hero banner */}
        <Section1 />
        {/*  home section about*/}
        <div id="about">
          <Section2 />
        </div>
        {/*  home section Menu*/}
        <div id="menu">
          <Section3 />
        </div>
        {/*  home section promotion*/}
        <div id="shop">
          <Section4 />
        </div>
      </Layout>
    </>
  );
}

export default Home;
