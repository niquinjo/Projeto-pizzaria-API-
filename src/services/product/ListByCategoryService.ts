import prismaClient from "../../prisma";


interface ProducRequest{
    categoryId: string;
}

class ListByCategoryService{
    async execute({ categoryId}: ProducRequest){

        const findByCategory = await prismaClient.product.findMany({
            where:{
                categoryId: categoryId
            }
        })
    
        return findByCategory;
    }
}

export { ListByCategoryService }