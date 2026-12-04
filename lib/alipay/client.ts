import { AlipaySdk } from "alipay-sdk";
import { getAlipayConfig, type AlipayRuntimeConfig } from "./config";

export function createAlipaySdk(config?: AlipayRuntimeConfig) {
  const cfg = config ?? getAlipayConfig();
  return new AlipaySdk({
    appId: cfg.appId,
    privateKey: cfg.privateKey,
    alipayPublicKey: cfg.alipayPublicKey,
    gateway: cfg.gateway,
    signType: "RSA2",
  });
}
