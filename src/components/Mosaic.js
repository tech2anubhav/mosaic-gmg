import React, { Fragment, useEffect, useState } from "react";
// import { useLocation } from "react-router";
import { MBG } from "../Assets/images";

// import tempBlock from "../Assets/images/tempBlock.jpeg";

export default function CustomMosaic({
  height,
  images,
  newImage,
  randomRef,
  totalBlocksRef,
  width,
  isLogoShown,
}) {
  // const { pathname } = useLocation();
  // const [blockSize, setBlockSize] = useState(0);
  const [columns, setColumns] = useState(0);
  const [rows, setRows] = useState(0);
  const [blockContainerDimensions, setBlockContainerDimensions] = useState({
    width: 0,
    height: 0,
  });

  const getRandomArray = (length) => {
    let arr = [];
    let num = 0;

    const generateRandomArray = () => {
      if (arr.length === length) {
        return;
      }

      num = Math.floor(Math.random() * length);
      if (!arr.includes(num) && !isNaN(num)) {
        arr.push(num);
      }
      generateRandomArray();
    };
    generateRandomArray();
    return arr;
  };

  function initializeApp() {
    let blockSize = Math.ceil(Math.sqrt((width * height) / 360));
    let rows = Math.floor(height / blockSize);
    let columns = Math.floor(width / blockSize);
    let containerWidth = width / columns;
    let containerHeight = height / rows;

    // setBlockSize(blockSize);
    setBlockContainerDimensions({
      width: containerWidth,
      height: containerHeight,
    });
    setRows(rows);
    setColumns(columns);

    totalBlocksRef.current = rows * columns;
    let randomArr = getRandomArray(rows * columns);
    if (randomRef.current.length !== randomArr.length) {
      randomRef.current = randomArr;
      localStorage.setItem("random", JSON.stringify(randomArr));
    }
  }

  useEffect(() => {
    initializeApp();
  }, [width, height]); // eslint-disable-line

  const GetBlocks = () => {
    let blocks = [];

    let count = 0;
    for (let i = 0; i < rows * columns; i++) {
      blocks.push(
        <Fragment key={count}>
          <div
            className="block"
            style={{
              ...blockContainerDimensions,
              left:
                blockContainerDimensions.width * Math.floor(count % columns),
              top: blockContainerDimensions.height * Math.floor(i / columns),
              zIndex: 2,
              backgroundPositionX:
                -blockContainerDimensions.width * Math.floor(count % columns),
              backgroundPositionY:
                -blockContainerDimensions.height * Math.floor(i / columns),
              backgroundImage: images[count] ? `url(${MBG})` : null,
              // background: "#fff",
              // opacity: 0.7,
            }}
            id={count}
          >
            {/* {!images && pathname.includes("static") ? (
            <img
              height={blockSize}
              width={blockSize}
              alt=""
              src={`${process.env.PUBLIC_URL}/meetTheFuture/${count}.png`}
            />
          ) : images && images[count] ? (
            <img
              height={blockSize}
              width={blockSize}
              alt=""
              src={images[count]}
              sty
            />
          ) : null} */}
          </div>
          <div
            style={{
              ...(images[count]
                ? { backgroundImage: `url(${images[count]})` }
                : { backgroundColor: "#fff" }),
              ...blockContainerDimensions,
              left:
                blockContainerDimensions.width * Math.floor(count % columns),
              top: blockContainerDimensions.height * Math.floor(i / columns),
              position: "absolute",
              zIndex: 1,
              opacity: images[count] ? 0.5 : {},
              backgroundSize: "contain",
            }}
          />
        </Fragment>
      );
      count++;
    }
    return blocks;
  };

  return (
    <div
      style={{
        position: "relative",
        width: width,
        height: height,
      }}
    >
      {newImage.image && !isLogoShown ? (
        <div
          className="new-image"
          style={
            newImage.width
              ? newImage
              : {
                  height: height / 2,
                  width: height / 2,
                  left: width / 2 - height / 4,
                  top: height / 4,
                }
          }
        >
          <img
            src={newImage.image}
            style={{ width: "100%", height: "100%" }}
            alt=""
          />
        </div>
      ) : null}
      <GetBlocks />
    </div>
  );
}
