interface OrderRequest {
    orderId: string;
}
declare class FinishOrderService {
    execute({ orderId }: OrderRequest): Promise<{
        name: string | null;
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        table: number;
        status: boolean;
        draft: boolean;
    }>;
}
export { FinishOrderService };
//# sourceMappingURL=FinishOrderService.d.ts.map