import prismaClient from "../../prisma";

interface ProductRequest {
    name: string;
    description: string;
    price: string;
    banner: string;
    categoryId: string;
}


class CreateProductService {
    async execute({ name, description, price, banner, categoryId }: ProductRequest ) {

        const product = await prismaClient.product.create({
            data:{
                name: name,
                price: price,
                description: description,
                banner: banner,
                categoryId: categoryId,
            }
        })

        return product;
    }
}


export { CreateProductService };