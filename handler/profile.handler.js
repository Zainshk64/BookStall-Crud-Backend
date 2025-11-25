const fs = require("fs");
const path = require("path");

// directory where images will be saved
const uploadsDir = path.join(__dirname, "../uploads");

// make directory if it doesn't exist
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

module.exports = {
  // Save image uploaded by Multer (req.file)
  saveFromFile: async (file) => {
    try {
      // Multer already saved file, return its path
      return `/uploads/${file.filename}`;
    } catch (error) {
      console.error("Error in saveFromFile:", error);
      return null;
    }
  },

  // Save base64 image from request body
  saveFromBase64: async (base64String) => {
    try {
      // extract only the base64 part
      const matches = base64String.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
      const base64Data = matches ? matches[2] : base64String;

      const fileName = `image_${Date.now()}.png`;
      const filePath = path.join(uploadsDir, fileName);

      fs.writeFileSync(filePath, Buffer.from(base64Data, "base64"));

      return `/uploads/${fileName}`;
    } catch (error) {
      console.error("Error in saveFromBase64:", error);
      return null;
    }
  },
};
