# Nova Flow

B2B 场景化 Agent 落地作品集（Next.js）：面向招聘者可直接点开演示，不需要先配环境。

**作者：** [Iris Lin](https://github.com/Iris-Lin-Automation) · Applied AI / 全栈自动化

## Live demos（推荐先看）

| 页面 | 说明 | 链接 |
| --- | --- | --- |
| 落地站 | 定位、合作方式、案例入口、诊断 CTA | https://nova-flow-dusky.vercel.app |
| 询盘作战台 | 站外询盘中枢：队列、客户、草稿回复、人工审核 | https://novaflow-desk.vercel.app/workbench |
| 案例演示 | 交付包 / 报表等可切换 demo | https://nova-flow-dusky.vercel.app/demo/delivery |

招聘者 3 分钟路径：

1. 打开落地站，看「你能买到什么」与案例区  
2. 进入 `/workbench`，点开一条超时询盘，看状态流转与英文草稿  
3. 回到 GitHub 本仓库 README，对照技术栈与本地启动方式  

## 这个项目证明什么

- **产品化表达**：把 AI Agent 包装成可成交的 B2B 交付（诊断 → 单流程 → 陪跑），而不是模型 demo  
- **人机协同**：报价/审批等关键节点保留人工审核，符合真实外贸/供应链约束  
- **可交互作战台**：询盘入库、客户识别、资料匹配、草稿生成、跟进与审计轨迹  
- **工程完整度**：Next.js App Router、API routes、可选 Neon DB、Vercel 部署；支付相关能力有沙箱配置位（密钥不进仓库）  

## Tech stack

- **Frontend:** Next.js 15 · React 19 · TypeScript · Tailwind CSS  
- **Backend:** Next.js Route Handlers · Zod  
- **Data (optional):** Neon / serverless SQL（本地无 DB 时可用 seed / 演示数据）  
- **Deploy:** Vercel（本仓库可直接 Import 连接生产域名）  

## Local development

```bash
npm install
cp .env.example .env.local   # 可先留空，多数页面仍可预览
npm run dev
```

打开 http://localhost:3000  

常用路径：

- `/` 落地站  
- `/workbench` 询盘作战台  
- `/demo/delivery` 案例演示  

## Deploy to your GitHub + Vercel

1. 本仓库已在 `Iris-Lin-Automation/nova-flow`  
2. Vercel → Add New Project → Import 该 GitHub 仓库  
3. 生产环境如需作战台持久化 / 支付宝沙箱，在 Vercel 填 `.env.example` 中的变量（**不要**把 `.env.local` 提交进 Git）  
4. 自定义域名或沿用现有：  
   - 营销站：`nova-flow-dusky.vercel.app`  
   - Desk：`novaflow-desk.vercel.app`  

## Repository layout（招聘者速览）

```
app/                 # 落地页、demo、workbench API、pay 回流
components/          # Hero、案例、InquiryWorkbench 等
lib/                 # demos / salesDemo / workbench-db / alipay（无密钥）
public/workbench/    # 作战台静态前端资源
sales-demo/          # 交付包示例材料
```

## Contact

- GitHub: https://github.com/Iris-Lin-Automation  
- Email: l13288435197@gmail.com  

---

> 敏感配置（数据库 URL、支付宝私钥等）仅通过环境变量注入；仓库内仅保留 `.env.example`。
