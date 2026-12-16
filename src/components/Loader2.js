import React from "react";
import { css } from "@emotion/react";
import ScaleLoader from "react-spinners/ScaleLoader";

const Loader = ({ height, width, color }) => {
  //--loader css--
  const override = css`
    display: flex !important;
    align-items: center;
    justify-content: center;
    // border-color: red;
  `;
  return (
    <>
      <ScaleLoader
        color={color ? color : "#424242"}
        loading={true}
        css={override}
        height={height ? height : 10}
        width={width ? width : 5}
      />
    </>
  );
};

export default Loader;
