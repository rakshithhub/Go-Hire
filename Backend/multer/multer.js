// import multer from "multer";
// import path from "path";
// import {CloudinaryStorage} from 'multer-storage-cloudinary';

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // save in 'uploads' folder
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = Date.now() + path.extname(file.originalname);
//     cb(null, uniqueName);
//   },
// });

// export const upload = multer({storage});

import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../utils/cloudanary/cloudanary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let resource_type = "auto"; // auto-detect image/pdf/video

    return {
      folder: "uploads",
      resource_type, // allows PDFs and others
      allowed_formats: ["pdf", "jpg", "png", "jpeg"],
      public_id: file.originalname.split(".")[0], // optional
    };
  },
});

const upload = multer({ storage });

export default upload;
