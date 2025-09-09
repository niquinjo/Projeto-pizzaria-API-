"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListByCategoryController = void 0;
const ListByCategoryService_1 = require("../../services/product/ListByCategoryService");
class ListByCategoryController {
    async handle(req, res) {
        const categoryId = req.query.categoryId;
        const listByCategory = new ListByCategoryService_1.ListByCategoryService;
        const products = await listByCategory.execute({
            categoryId
        });
        return res.json(products);
    }
}
exports.ListByCategoryController = ListByCategoryController;
//# sourceMappingURL=ListByCategoryController.js.map