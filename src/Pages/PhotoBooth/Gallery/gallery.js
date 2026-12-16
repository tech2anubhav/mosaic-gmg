import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Loader from "../../../components/Loader";
import { getAllImages } from "../../../_api";
import SWR from "../../500";
import InfiniteScroll from "react-infinite-scroll-component";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import CustomLoader from "../../../components/CustomLoader";
import arrowTop from "../../../Assets/img/arrow-top.png";

export default function Gallery() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [imagesToShow, setImagesToShow] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(0);
  const [zoomImage, setZoomImage] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.pageYOffset;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll, { passive: true });
    };
  }, []);

  useEffect(() => {
    if (images.length) handleLoadNext();
  }, [images]);

  useEffect(() => {
    if (
      images.length > imagesToShow.length &&
      imagesToShow.length &&
      imagesToShow.length % 4 === 0 &&
      imagesToShow.length < 28
    )
      handleLoadNext();
  }, [imagesToShow]);

  useEffect(() => {
    if (imagesToShow.length === images.length) handleMorePhoto();
  }, [imagesToShow, images]);

  const handleLoadNext = (limit = 4) => {
    setTimeout(() => {
      let arr = [...imagesToShow];
      for (
        let i = imagesToShow.length;
        i <
        (imagesToShow.length + limit > images.length
          ? images.length
          : imagesToShow.length + limit);
        i++
      ) {
        arr[i] = images[i];
      }

      setImagesToShow(arr);
    }, 1000);
  };

  const handleMorePhoto = () => {
    if (!images.length) setLoading(true);
    setPage(page + 1);
    getAllImages({
      setData: setImages,
      callback: { loading: setLoading, error: setError },
      page: page + 1,
    });
  };

  return loading ? (
    <Loader />
  ) : error ? (
    <SWR />
  ) : (
    <>
      <div className="galleryPageOuter">
        <div className="text-center">
          <h1> Photo Gallery </h1>
        </div>

        <div className="container" style={{ marginBottom: 150 }}>
          <div className="fixedActions w-100 text-center">
            <span
              className="rippleBtn"
              style={{ position: "inherit" }}
              onClick={() => navigate("/")}
            >
              Click Again
            </span>
          </div>

          <InfiniteScroll
            className="customRow mT40"
            dataLength={imagesToShow.length}
            next={handleLoadNext}
            hasMore={true}
            loader={
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItemstems: "center",
                }}
              >
                <CustomLoader
                  size={10}
                  color={"yellow"}
                  upTo={10}
                  speed={0.6}
                />
              </div>
            }
          >
            {imagesToShow?.map((image, index) => (
              <div
                className="colThird mB20 effect-4"
                key={index}
                onClick={() => setZoomImage(index)}
              >
                <div className="galleryBox">
                  <img src={image} alt="" />
                </div>
              </div>
            ))}
          </InfiniteScroll>
        </div>

        {zoomImage !== null && (
          <Lightbox
            mainSrc={imagesToShow[zoomImage]}
            nextSrc={imagesToShow[(zoomImage + 1) % imagesToShow.length]}
            prevSrc={
              imagesToShow[
                (zoomImage + imagesToShow.length - 1) % imagesToShow.length
              ]
            }
            onCloseRequest={() => setZoomImage(null)}
            onMovePrevRequest={() =>
              setZoomImage(
                (zoomImage + imagesToShow.length - 1) % imagesToShow.length
              )
            }
            onMoveNextRequest={() =>
              setZoomImage((zoomImage + 1) % imagesToShow.length)
            }
          />
        )}
      </div>
      <div
        style={{
          display: scrollPosition > 200 ? "block" : "none",
          position: "fixed",
          bottom: 20,
          right: 20,
        }}
      >
        <button
          className="rippleBtn capture backtoTop"
          onClick={() => window.scrollTo(0, 0)}
        >
          <span>
            <img src={arrowTop} alt="" />
          </span>
        </button>
      </div>
    </>
  );
}
