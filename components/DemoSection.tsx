import { DemoVideo } from "@/components/DemoVideo";

const pains = [
  "每天早上要登好几个后台：抖店看 GMV / 订单 / 退款率，千川看消耗 / ROI",
  "再导表、Excel 算指标、截图发老板——数据还经常滞后",
  "多店铺一开，手工汇总更累，真正该盯的异常反而被淹没",
];

const features = [
  {
    title: "自动抓数汇总",
    body: "每天早上自动汇总店铺经营与广告消耗，不用再逐个后台导出。",
  },
  {
    title: "异常诊断提醒",
    body: "自动对比：哪家店下滑、哪个计划 ROI 低、哪个品退款异常、今天该优先盯什么。",
  },
  {
    title: "飞书一键推送",
    body: "结构化日报 / 周报自动发到飞书群，打开消息就能看全局。",
  },
];

export function DemoSection() {
  return (
    <section id="demo" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">LIVE DEMO</p>
        <h2 className="h-section">千川 / 抖店经营仪表盘，晨报直接进飞书。</h2>
        <p className="lead">
          还在每天手动登后台、导数据、Excel 算 ROI、再截图发给老板？
          这套脚本把 2–3 小时手工活，压缩成飞书里 10 分钟看异常。
        </p>

        <div className="mt-10">
          <DemoVideo
            src="/videos/feishu-ops-dashboard.mp4"
            poster="/videos/feishu-ops-dashboard-poster.jpg"
            title="千川 / 抖店经营仪表盘 · 演示"
            caption="滑入视口自动静音播放，可打开声音或用控制条操作。"
          />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel p-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">
              痛点
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
              {pains.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">
              脚本能做什么
            </p>
            <div className="mt-4 space-y-4">
              {features.map((item, index) => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-fg">
                    {index + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-semibold text-fg">
              效果：2–3 小时手工 → 飞书看一眼，10 分钟处理异常
            </p>
            <p className="mt-1 text-sm text-muted">
              做抖店 / 千川、或多平台电商的运营，如果你还卡在手工报表，可以聊聊怎么接到你的飞书。
            </p>
          </div>
          <a href="#contact" className="btn-primary shrink-0">
            预约流程试跑
          </a>
        </div>
      </div>
    </section>
  );
}
