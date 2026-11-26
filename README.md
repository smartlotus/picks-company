# Picks Company Site

Picks 公司官网与三件产品的统一 Cloudflare Pages 站点。

- `/` — 公司首页中文（夜潮 + 横向作品展厅）
- `/en/` — English home
- `/products/pickup/` — Pickup 产品页
- `/products/pickplan/` — Pickplan 产品页
- `/products/pickbank/` — PickBank 产品页

## 本地预览

```bash
python3 scripts/build_pages.py   # 渲染中英双版本首页
python3 scripts/assemble.py      # 组装三个产品页
python3 -m http.server 8799 --directory site
```

打开 <http://localhost:8799>。

## 部署

```bash
python3 scripts/build_pages.py
python3 scripts/assemble.py
wrangler pages deploy site --project-name picks-company --branch main
```

`site/products/` 是由 `scripts/assemble.py` 从三个现有产品官网复制、重写相对路径并注入统一 Picks 星座导航而生成的发布产物；不要只手工修改生成副本，应该改源站或组装脚本。
