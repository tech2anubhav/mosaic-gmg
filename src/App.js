import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./Pages/404";
// import SWR from "./Pages/500";
// import Data from "./Pages/Data";
import MosaicGallery from "./Pages/Mosaic";
// import Capture from "./Pages/PhotoBooth/Capture/capture";
// import Registration from "./Pages/Registration";

require("dotenv").config();
export default function App() {
  return (
    <>
      <BrowserRouter basename="/mosaic/gmg">
        <Routes>
          {/* <Route path="/" element={<Registration />} /> */}
          {/* <Route path="/capture" element={<Capture />} /> */}
          <Route path="/" element={<MosaicGallery />} />
          {/* <Route path="/static" element={<MosaicGallery />} /> */}
          <Route path="/error" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
