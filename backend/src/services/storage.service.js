const ImageKit = require("imagekit");

let imagekit;

function getImageKit() {
    if (!imagekit) {
        const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
        const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
        const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

        if (!publicKey || !privateKey || !urlEndpoint) {
            throw new Error(
                "ImageKit credentials missing. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT in backend/.env to upload files."
            );
        }

        imagekit = new ImageKit({
            publicKey,
            privateKey,
            urlEndpoint
        });
    }
    return imagekit;
}

async function uploadFile(file, fileName) {
    const result = await getImageKit().upload({
        file: file, // required
        fileName: fileName, // required
    })

    return result; // Return the URL of the uploaded file
}

module.exports = {
    uploadFile
}