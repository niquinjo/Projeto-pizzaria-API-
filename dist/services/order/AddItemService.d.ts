interface ItemRequest {
    orderId: string;
    productId: string;
    amount: number;
}
declare class AddItemService {
    execute({ orderId, productId, amount }: ItemRequest): Promise<{
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        orderId: string;
        productId: string;
        amount: number;
    }>;
}
export { AddItemService };
//# sourceMappingURL=AddItemService.d.ts.map