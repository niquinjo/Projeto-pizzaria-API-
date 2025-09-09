interface DetailRequest {
    orderId: string;
}
declare class DetailOrderService {
    execute({ orderId }: DetailRequest): Promise<({
        product: {
            name: string;
            id: string;
            createdAt: Date | null;
            updatedAt: Date | null;
            description: string;
            price: string;
            banner: string;
            categoryId: string;
        };
        order: {
            name: string | null;
            id: string;
            createdAt: Date | null;
            updatedAt: Date | null;
            table: number;
            status: boolean;
            draft: boolean;
        };
    } & {
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        orderId: string;
        productId: string;
        amount: number;
    })[]>;
}
export { DetailOrderService };
//# sourceMappingURL=DetailOrderService.d.ts.map