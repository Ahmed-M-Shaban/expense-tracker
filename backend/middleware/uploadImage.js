const fs = require("fs");
const path = require("path");

const sharp = require("sharp");
const multer = require("multer");

const ApiError = require("../utils/ApiError");

// const multerStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/categories");
//   },
//   filename: function (req, file, cb) {
//     const exe = file.mimetype.split("/")[1];
//     const filename = `category-${uuidv4()}-${Date.now()}.${exe}`;
//     cb(null, filename);
//   },
// });

const multerOptions = () => {
  const multerStorage = multer.memoryStorage();

  const multerFilter = function (req, file, cb) {
    if (file.mimetype.startsWith("image")) {
      console.log(file.mimetype);
      cb(null, true);
    } else {
      cb(new ApiError("sorry, we accept only images.", 400), false);
    }
  };

  const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
  return upload;
};

exports.uploadSingleImage = (fieldName) => {
  const upload = multerOptions();

  return upload.single(fieldName);
};

exports.uploadMixOfImages = (arrayOfFields) => {
  const upload = multerOptions();

  return upload.fields(arrayOfFields);
};

exports.uploadAndResizeProfileImage = (fieldName, folderName, filePrefix) => [
  this.uploadSingleImage(fieldName),
  async (req, res, next) => {
    const fileName = `${filePrefix || ""}-${Date.now()}.jpeg`;
    const folderPath = path.join("uploads", folderName);

    // Ensure folder exists
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    if (req.file) {
      await sharp(req.file.buffer)
        // .resize()
        .toFormat("jpeg")
        .jpeg({ quality: 40 })
        .toFile(`uploads/${folderName}/${fileName}`);

      req.body.profileImage = fileName;
    }

    next();
  },
];
