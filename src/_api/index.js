import axios from "axios";

// export const getAllImages = async () => {
//   try {
//     const { status, data } = await axios.get(
//       `https://engagements.vehub.live/tf_mosaic/api/allcontact`
//     );
//     if (status === 200) {
//       return data;
//     }
//   } catch (err) {
//     return err;
//   }
// };

export const uploadImage = async ({ body, setLoading, setError, setUrl }) => {
  try {
    const response = await axios.post(
      "https://engagements.vehub.live/photobooth_api",
      // "https://dreamcast.co.in/laravel_api/api/store_img",
      body
    );
    if (response?.status === 200) {
      setLoading(false);
      setUrl(response?.data?.imageurl);
      return true;
    }
  } catch (err) {
    setError(err);
    setLoading(false);
    return false;
  }
};

// export const submitForm = async ({ body, setLoading }) => {
//   try {
//     const { status, data } = await axios.post(
//       "https://engagements.vehub.live/tf_mosaic/api/store_data",
//       // "https://dreamcast.co.in/laravel_api/api/store_data",
//       body
//     );
//     if (status === 200) {
//       setLoading(false);
//       return data;
//     }
//   } catch (err) {
//     setLoading(false);
//     return err;
//   }
// };

// export const getData = async ({ body, setData, setLoading }) => {
//   try {
//     setLoading(true);
//     const response = await axios.post(
//       "https://engagements.vehub.live/tf_mosaic/api/filterdata",
//       body
//     );
//     if (response?.status === 200) {
//       setLoading(false);
//       setData(response?.data?.data?.original);
//     }
//   } catch (err) {
//     setLoading(false);
//     return err;
//   }
// };
