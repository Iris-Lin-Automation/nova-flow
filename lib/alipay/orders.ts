/** @deprecated use pay-db — kept as thin re-exports for older imports */
export {
  amountEquals,
  createPayOrder as createOrder,
  findPayOrder as findOrder,
  markOrderClosed as markClosed,
  newOutTradeNo,
  type PayOrder,
  type PayOrderStatus,
} from "./pay-db";

import { markOrderPaidAndGrant } from "./pay-db";
import { PAY_PRODUCT } from "./config";

export async function markPaid(outTradeNo: string, tradeNo: string, _unlockDays?: number) {
  const { order } = await markOrderPaidAndGrant({
    outTradeNo,
    tradeNo,
    credits: PAY_PRODUCT.creditsPerPurchase,
  });
  return order;
}

export function findActiveUnlock() {
  return null;
}
