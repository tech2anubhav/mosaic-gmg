import React, { useEffect } from "react";

export default function NotFound() {
  useEffect(function () {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        color: "#2c0c49",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>:(</h1>
      <h2>Oops something went wrong ..!</h2>
    </div>
  );
}
