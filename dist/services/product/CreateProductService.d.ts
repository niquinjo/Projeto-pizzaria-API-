interface ProductRequest {
    name: string;
    description: string;
    price: string;
    banner: string;
    categoryId: string;
}
declare class CreateProductService {
    execute({ name, description, price, banner, categoryId }: ProductRequest): Promise<{
        name: string;
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        description: string;
        price: string;
        banner: string;
        categoryId: string;
    }>;
}
export { CreateProductService };
//# sourceMappingURL=CreateProductService.d.ts.map