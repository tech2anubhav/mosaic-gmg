import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { saveAs } from "file-saver";
import Webcam from "react-webcam";
import sound from "../../../Assets/Sounds/camerashutter6305.mp3";
import { uploadImage } from "../../../_api";
import SWR from "../../500";
import html2canvas from "html2canvas";
import imageCompression from "browser-image-compression";
import { download, refresh, captureIcon, next } from "../../../Assets/img";
import { Frames } from "../../../Assets/Frames";
import "../../../Assets/css/bootstrap.min.css";
import "../../../Assets/css/animation.css";
import "../../../Assets/css/reset.css";
import "../../../Assets/css/style.css";
import "../../../Assets/css/custom.css";
import "../../../Assets/css/effectanimation.css";
import "../../../Assets/css/responsive.css";

export default function Capture() {
  useEffect(() => {
    let imagetocalc = document.getElementById("imagetocalculate");
    setImageheight(imagetocalc?.clientHeight);
    window.addEventListener("resize", handleResize);
    window.addEventListener("load", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleResize);
    };
  }, []); // eslint-disable-line

  function handleResize() {
    let imagetocalc = document.getElementById("imagetocalculate");
    setImageheight(imagetocalc?.clientHeight);
  }

  const navigate = useNavigate();
  const webCamRef = useRef(null);
  const imageFrameRef = useRef(null);
  const imagetocalc = useRef(null);

  const [finalImage, setFinalImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageheight, setImageheight] = useState(false);
  const [error, setError] = useState(false);
  const [canvasImage, setCanvasImage] = useState(null);
  const [imgCompress, setImgCompress] = useState(null);
  const [url, setUrl] = useState(null);

  const capture = () => {
    new Audio(sound).play();
    const imageSrc = webCamRef.current.getScreenshot();
    setFinalImage(imageSrc);
  };

  const NewCapture = () => {
    setFinalImage(null);
    setCanvasImage(null);
    setUrl(null);
  };

  const handleImageUpload = () => {
    setLoading(true);
    html2canvas(imageFrameRef.current, { scale: 2 }).then(function (canvas) {
      const dataURL = canvas.toDataURL("image/jpeg");
      changeDataUrlToBlob(dataURL);
    });
  };

  const changeDataUrlToBlob = async (url) => {
    let blob = await fetch(url);
    blob = await blob.blob();
    setImgCompress(blob);
  };

  const compressImage = async () => {
    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    const compressedImage = await imageCompression(imgCompress, options);
    const dataURL = await imageCompression.getDataUrlFromFile(compressedImage);
    uploadFinalImage(dataURL);
  };

  const uploadFinalImage = (dataURL) => {
    setCanvasImage(dataURL);
    const imageData = new FormData();
    imageData.append("image", dataURL);
    uploadImage({
      body: imageData,
      setLoading,
      setError,
      setUrl,
    });
  };

  useEffect(() => {
    if (imgCompress) {
      compressImage();
    }
  }, [imgCompress]); // eslint-disable-line

  useEffect(() => {
    handleResize();
  }, [url]);

  const handleImageDownload = () => {
    saveAs(canvasImage, "TRANE.jpeg");
  };

  const renderFinal = () => (
    <>
      <div>
        <div className="framephotoboothpreview" style={{ height: imageheight }}>
          <img
            src={canvasImage}
            alt=""
            ref={imagetocalc}
            id="imagetocalculate"
          />
        </div>

        <div className="actionBlock btnAction">
          <div className="text-center mT30 btnsOuter">
            <div
              className="shareOuter"
              style={{
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <img src={download} alt="" onClick={handleImageDownload} />

              <img src={refresh} alt="" onClick={NewCapture} />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderDownload = () => (
    <>
      <div className="framephotobooth">
        <div ref={imageFrameRef}>
          <div
            className="descpertionSec takephotoSec"
            style={{ height: imageheight }}
          >
            <div className="pictureArea dynmaicBg">
              <div
                className="capturePic"
                style={{ backgroundImage: `url(${finalImage})` }}
              />
            </div>

            <div className="frameV2">
              <img id="imagetocalculate" src={Frames[0]} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="actionBlock btnAction">
        <div className="text-center mT30 btnsOuter">
          <div
            className="rippleBtn mR10"
            onClick={!loading ? handleImageUpload : () => false}
          >
            {loading ? (
              <div
                style={{
                  display: "flex",
                  width: "80%",
                  justifyContent: "space-around",
                  alignItems: "center",
                }}
              >
                <i
                  className="fa fa-spinner fa-spin"
                  style={{ fontSize: "xxx-large" }}
                />
              </div>
            ) : (
              <img src={next} alt="" width={80} />
            )}
          </div>

          {!loading ? (
            <div className="rippleBtn">
              {" "}
              <img src={refresh} alt="" width={80} onClick={NewCapture} />{" "}
            </div>
          ) : null}
        </div>
      </div>
    </>
  );

  const renderCapture = () => (
    <>
      <div className="framephotobooth">
        <div
          className="descpertionSec takephotoSec"
          style={{ height: imageheight }}
        >
          <div className="pictureArea dynmaicBg">
            <Webcam
              id="my-video"
              className="capturePic"
              audio={false}
              ref={webCamRef}
              screenshotFormat="image/jpeg"
              forceScreenshotSourceSize="true"
              width={100 + "%"}
              height={100 + "%"}
              screenshotQuality={1}
              videoConstraints={{
                width: "640",
                height: "480",
                facingMode: "user",
              }}
            />

            <div className="frameFinal">
              <img id="imagetocalculate" src={Frames[0]} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="actionBlock">
        <div className="text-center mT20">
          <button className="rippleBtn capture" onClick={capture}>
            <span>
              <img src={captureIcon} alt="" />
            </span>
          </button>
        </div>
      </div>
    </>
  );

  return error ? (
    <SWR />
  ) : (
    <>
      <section className="wrapper ellipse-bg">
        <div className="">
          <div className="framephotoboothOuter">
            {url ? (
              <div className="fixedActions">
                <span
                  className="rippleBtn"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/mosaic")}
                >
                  Mosaic
                </span>
              </div>
            ) : null}

            {canvasImage && !loading
              ? renderFinal()
              : finalImage
              ? renderDownload()
              : renderCapture()}
          </div>
        </div>
      </section>

      <div id="warning-message">
        This website is only viewable in landscape mode
      </div>
    </>
  );
}
