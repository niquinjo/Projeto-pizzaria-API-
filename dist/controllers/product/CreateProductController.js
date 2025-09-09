"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductController = void 0;
const CreateProductService_1 = require("../../services/product/CreateProductService");
const cloudinary_1 = require("cloudinary");
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET,
});
class CreateProductController {
    async handle(req, res) {
        const { name, price, description, categoryId } = req.body;
        const createProductService = new CreateProductService_1.CreateProductService();
        if (!req.files || Object.keys(req.files).length === 0) {
            throw new Error("Error upload file");
        }
        else {
            const uploaded = req.files["file"];
            const file = Array.isArray(uploaded) ? uploaded[0] : uploaded; // garante que seja um único
            const resultFile = await new Promise((resolve, reject) => {
                cloudinary_1.v2.uploader.upload_stream({}, function (error, result) {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(result);
                }).end(file.data);
            });
            const product = await createProductService.execute({
                name,
                description,
                price,
                banner: resultFile.url,
                categoryId
            });
            return res.json(product);
        }
    }
}
exports.CreateProductController = CreateProductController;
//# sourceMappingURL=CreateProductController.js.map