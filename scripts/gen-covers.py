from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

out = Path(r"D:\projects\nova-flow\public\images\ai\covers")

covers = [
    {
        "file": "logistics-tracking.webp",
        "bg": (11, 58, 74),
        "accent": (103, 232, 249),
        "panel": (8, 51, 68),
        "title": "运单自动盯进度",
        "sub": "延误滞留 → 卡片推调度",
        "badge": "物流 · 供应链",
    },
    {
        "file": "trade-spec-qa.webp",
        "bg": (67, 32, 16),
        "accent": (251, 146, 60),
        "panel": (50, 24, 12),
        "title": "规格关税秒问秒回",
        "sub": "询盘自动记成一行",
        "badge": "外贸 · 大宗",
    },
    {
        "file": "agent-orchestration.webp",
        "bg": (36, 20, 70),
        "accent": (167, 139, 250),
        "panel": (28, 16, 54),
        "title": "多人指令自动排队",
        "sub": "结果按时推到飞书",
        "badge": "协同调度",
    },
    {
        "file": "qa-knowledge-base.webp",
        "bg": (14, 55, 48),
        "accent": (52, 211, 153),
        "panel": (10, 42, 36),
        "title": "公司资料秒查",
        "sub": "答案带来源可核对",
        "badge": "企业知识库",
    },
]

font_path = next(
    (
        p
        for p in [
            r"C:\Windows\Fonts\msyh.ttc",
            r"C:\Windows\Fonts\simhei.ttf",
            r"C:\Windows\Fonts\simsun.ttc",
        ]
        if Path(p).exists()
    ),
    None,
)


def font(size: int):
    if font_path:
        return ImageFont.truetype(font_path, size)
    return ImageFont.load_default()


W, H = 1280, 800
for c in covers:
    img = Image.new("RGB", (W, H), c["bg"])
    draw = ImageDraw.Draw(img)

    # soft grid
    grid = tuple(min(255, v + 18) for v in c["bg"])
    for x in range(80, W, 160):
        draw.line([(x, 40), (x, H - 40)], fill=grid, width=1)
    for y in range(80, H, 120):
        draw.line([(40, y), (W - 40, y)], fill=grid, width=1)

    draw.rectangle([0, 0, 16, H], fill=c["accent"])
    draw.rounded_rectangle([72, 140, W - 72, H - 140], radius=28, fill=(255, 255, 255))
    draw.rounded_rectangle([112, 190, 430, 255], radius=14, fill=c["accent"])
    draw.text((136, 205), c["badge"], fill=(15, 20, 28), font=font(28))
    draw.text((112, 300), c["title"], fill=(18, 24, 32), font=font(58))
    draw.text((112, 400), c["sub"], fill=(75, 85, 99), font=font(32))
    draw.rounded_rectangle([112, 500, 540, 565], radius=14, fill=c["panel"])
    draw.text((136, 518), "Nova Flow · 企业落地", fill=(255, 255, 255), font=font(26))

    path = out / c["file"]
    img.save(path, format="WEBP", quality=88, method=6)
    print("wrote", path.name, path.stat().st_size)

# remove broken svg leftovers
for name in ["logistics-tracking.svg", "trade-spec-qa.svg"]:
    p = out / name
    if p.exists():
        p.unlink()
        print("removed", name)
