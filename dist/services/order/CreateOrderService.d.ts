interface OrderRequest {
    table: number;
    name: string;
}
declare class CreateOrderService {
    execute({ table, name }: OrderRequest): Promise<{
        name: string | null;
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        table: number;
        status: boolean;
        draft: boolean;
    }>;
}
export { CreateOrderService };
//# sourceMappingURL=CreateOrderService.d.ts.map