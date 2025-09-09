interface ProducRequest {
    categoryId: string;
}
declare class ListByCategoryService {
    execute({ categoryId }: ProducRequest): Promise<{
        name: string;
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        description: string;
        price: string;
        banner: string;
        categoryId: string;
    }[]>;
}
export { ListByCategoryService };
//# sourceMappingURL=ListByCategoryService.d.ts.map