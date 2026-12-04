import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type AlipayRuntimeConfig = {
  appId: string;
  privateKey: string;
  alipayPublicKey: string;
  gateway: string;
  mode: "sandbox" | "production";
  sellerId?: string;
};

type SandboxApp = {
  appId?: string;
  appPrivateKey?: string;
  appPrivatePkcsKey?: string;
  alipayPublicKey?: string;
  pid?: string;
};

type SandboxFile = {
  appIds?: SandboxApp[] | SandboxApp;
  appId?: string;
  appPrivatePkcsKey?: string;
  appPrivateKey?: string;
  alipayPublicKey?: string;
};

function loadSandboxFile(): SandboxFile | null {
  const file = path.join(process.cwd(), ".alipay-sandbox.json");
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, "utf8")) as SandboxFile;
  } catch {
    return null;
  }
}

function pickSandboxApp(sandbox: SandboxFile | null): SandboxApp | null {
  if (!sandbox) return null;
  const raw = sandbox.appIds;
  if (Array.isArray(raw)) return raw[0] ?? null;
  if (raw && typeof raw === "object") return raw;
  return null;
}

/** 优先沙箱文件（Node 用 PKCS#1），否则读环境变量（生产） */
export function getAlipayConfig(): AlipayRuntimeConfig {
  const sandbox = loadSandboxFile();
  const nested = pickSandboxApp(sandbox);
  const envAppId = process.env.ALIPAY_APP_ID?.trim() || process.env.AIPAY_APP_ID?.trim();
  const forceProd = process.env.ALIPAY_GATEWAY_MODE === "production";
  const useSandbox = Boolean(sandbox && nested?.appId) && !forceProd && !envAppId;

  const appId =
    (useSandbox ? nested?.appId : envAppId || nested?.appId || sandbox?.appId)?.trim() || "";
  const privateKey = (
    process.env.ALIPAY_PRIVATE_PKCS_KEY?.trim() ||
    process.env.AIPAY_PRIVATE_PKCS_KEY?.trim() ||
    nested?.appPrivatePkcsKey?.trim() ||
    sandbox?.appPrivatePkcsKey?.trim() ||
    process.env.ALIPAY_PRIVATE_KEY?.trim() ||
    nested?.appPrivateKey?.trim() ||
    sandbox?.appPrivateKey?.trim() ||
    ""
  ).trim();
  const alipayPublicKey = (
    process.env.ALIPAY_ALIPAY_PUBLIC_KEY?.trim() ||
    process.env.AIPAY_ALIPAY_PUBLIC_KEY?.trim() ||
    nested?.alipayPublicKey?.trim() ||
    sandbox?.alipayPublicKey?.trim() ||
    ""
  ).trim();

  if (!appId || !privateKey || !alipayPublicKey) {
    throw new Error(
      "支付宝配置缺失：请完成沙箱 .alipay-sandbox.json 或配置 ALIPAY_APP_ID / ALIPAY_PRIVATE_PKCS_KEY / ALIPAY_ALIPAY_PUBLIC_KEY",
    );
  }

  const gatewayEnv = process.env.ALIPAY_GATEWAY?.trim() || "";
  const modeHint = process.env.ALIPAY_GATEWAY_MODE?.trim();
  const mode: "sandbox" | "production" =
    modeHint === "production" || forceProd
      ? "production"
      : useSandbox ||
          modeHint === "sandbox" ||
          gatewayEnv.includes("alipaydev") ||
          gatewayEnv.includes("sandbox")
        ? "sandbox"
        : envAppId
          ? "production"
          : "sandbox";
  const gateway =
    gatewayEnv ||
    (mode === "sandbox"
      ? "https://openapi-sandbox.dl.alipaydev.com/gateway.do"
      : "https://openapi.alipay.com/gateway.do");

  return {
    appId,
    privateKey,
    alipayPublicKey,
    gateway,
    mode,
    sellerId: nested?.pid,
  };
}

export function getPublicBaseUrl(requestUrl?: string) {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.ALIPAY_RETURN_BASE?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (fromEnv) {
    return fromEnv.startsWith("http")
      ? fromEnv.replace(/\/$/, "")
      : `https://${fromEnv.replace(/\/$/, "")}`;
  }
  if (requestUrl) {
    const u = new URL(requestUrl);
    return `${u.protocol}//${u.host}`;
  }
  return "http://127.0.0.1:3000";
}

/** 增值商品：询盘交付报告包（不锁核心询盘功能） */
export const PAY_PRODUCT = {
  code: "report_pack",
  subject: "站外询盘中枢·询盘交付报告包",
  amountYuan: process.env.ALIPAY_UNLOCK_AMOUNT?.trim() || "0.01",
  creditsPerPurchase: 1,
} as const;
