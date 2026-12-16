import React from "react";

export default function MosaicLoader({ loader, loading }) {
  return loading ? (
    <div
      className="mosaic-loader"
      style={loader ? { backgroundColor: "rgba(255, 255, 255, 0.8)" } : {}}
    >
      <div className="lds-roller">
        <div />
        <div />
        <div />
      </div>
    </div>
  ) : null;
}
