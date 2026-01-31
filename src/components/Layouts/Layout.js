import React from "react";
import Header from "./Header"; // make sure file is Header.js
import Footer from "./Footer"; // make sure file is Footer.js

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main> {/* use <main> for semantic HTML */}
      <Footer />
    </>
  );
}

export default Layout;
