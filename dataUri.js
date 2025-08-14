import DataUriParser from "datauri/parser.js";
import path from "path";

const getDataUri = (file) => {
    if (!file || !file.buffer) {
        throw new Error("Invalid file data");
    }

    const parser = new DataUriParser();
    const extName = path.extname(file.originalname) || ".jpg";  // Default to .jpg if no extension

    return parser.format(extName, file.buffer);
};

export default getDataUri;
