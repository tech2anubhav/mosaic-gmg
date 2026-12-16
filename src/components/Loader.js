import React from "react";

export default function Loader() {
  return (
    <>
      <div className="lds-circle">
        <div className="lds-ellipsis">
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className="loaderOverlay" />
    </>
  );
}
