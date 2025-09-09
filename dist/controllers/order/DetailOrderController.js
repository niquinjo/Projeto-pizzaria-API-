"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetailOrderController = void 0;
const DetailOrderService_1 = require("../../services/order/DetailOrderService");
class DetailOrderController {
    async handle(req, res) {
        const orderId = req.query.orderId;
        const detailOrderService = new DetailOrderService_1.DetailOrderService();
        const orders = await detailOrderService.execute({
            orderId
        });
        return res.json(orders);
    }
}
exports.DetailOrderController = DetailOrderController;
//# sourceMappingURL=DetailOrderController.js.map