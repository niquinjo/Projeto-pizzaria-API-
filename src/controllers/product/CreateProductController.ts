import { Request, response, Response } from "express";
import { CreateProductService } from "../../services/product/CreateProductService";
import { UploadedFile } from "express-fileupload";

import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET,
});

class CreateProductController {
    async handle(req: Request, res: Response) {

        const { name, price,  description, categoryId } = req.body;

        const createProductService = new CreateProductService();


        if(!req.files || Object.keys(req.files).length === 0 ) {
            throw new Error("Error upload file");
        }else{
            const uploaded = req.files["file"];

            const file = Array.isArray(uploaded) ? uploaded[0] : uploaded; // garante que seja um único

            const resultFile: UploadApiResponse = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream({}, function (error, result) {
                    if(error){
                        reject(error);
                        return;
                    }
                    resolve(result)
                }).end(file.data)
            })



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

export { CreateProductController };