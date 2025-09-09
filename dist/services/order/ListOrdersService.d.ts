declare class ListOrdersService {
    execute(): Promise<{
        name: string | null;
        id: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        table: number;
        status: boolean;
        draft: boolean;
    }[]>;
}
export { ListOrdersService };
//# sourceMappingURL=ListOrdersService.d.ts.map