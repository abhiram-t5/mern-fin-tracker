import { API_PATH } from "./apiPaths.js";
import axiosInstance from "./axiosInstance.js";

const uploadImage = async (imageFile) => {
  const formData = new FormData();
  // append image file to form data
  formData.append("image", imageFile);

  try {
    const response = await axiosInstance.post(
      API_PATH.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data", // sethe content type to multipart/form-data
        },
      }
    );
    return response.data; // return  response data
  } catch (err) {
    console.error("Error uploading image:", err);
    throw err; // rethrow the error for handling in the calling function
  }
};

export default uploadImage;
