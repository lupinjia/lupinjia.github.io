# Agile-PF 项目主页（`static/agilepf/`）

面向 Agile-PF（Agile Point-Foot Biped Robot）的独立宣传主页，风格参考
<https://lite.berkeley-humanoid.org/>，内容取材于论文与补充视频：

- 论文：*Design and Learning-based Control of Agile-PF: an Agile and Easy-to-Reproduce Point-Foot Biped Robot*
- 期刊：*Robotics and Autonomous Systems* 207 (2027) 105809
- DOI：<https://doi.org/10.1016/j.robot.2026.105809>

## 文件结构与访问地址

所有文件都放在 `static/agilepf/`，Hugo 构建时会原样复制到 `public/agilepf/`，
因此推送到 `main` 后由现有 GitHub Actions 自动部署到：

```
https://lupinjia.github.io/agilepf/
```

站点使用相对路径（`./styles.css`、`./assets/...`、`#anchor`），完全自包含，
可以原样迁移到任意目录或独立域名。主要文件：

```
static/agilepf/
├── index.html              # 页面内容与结构
├── styles.css              # 全部样式（无外部 CDN / 字体依赖）
├── script.js               # 导航、滚动显隐、视频懒加载、灯箱、复制 BibTeX
├── favicon.svg
└── assets/
    ├── figures/            # 论文插图（WebP，来自论文 PDF）
    └── media/
        ├── hero-poster.webp
        ├── og-image.jpg    # 社交分享预览图
        ├── feishu-qr.png   # 飞书交流群二维码（640×640，由原始群海报裁出）
        ├── demos/          # 9 段演示视频的本地封面（WebP，视频本体走远程 URL）
        └── failures/       # 4 段早期测试 / 失败案例视频的本地封面（WebP）
```

## 视频与 PDF 使用远程 URL

为避免大文件进入 Git 仓库，所有视频与论文 PDF 均直接引用
`https://asset.jiayasen.top/assets/projects/agilepf/` 下的远程地址，仓库内只保留
轻量封面图（WebP）：

| 用途 | 远程 URL（前缀均为 `https://asset.jiayasen.top/assets/projects/agilepf/`） |
| --- | --- |
| 完整演示视频 | `agilepf_demo_video.mp4` |
| 9 段实验结果 | `running.mp4`、`slope-30.mp4`、`payload-balance-10kg.mp4`、`payload-walk-7.5kg.mp4`、`push-recovery.mp4`、`stairs-15cm.mp4`、`cobbled-road.mp4`、`grassland.mp4`、`dirt-road.mp4` |
| 失败案例 / 早期测试 | `moving_backward.mp4`、`swing_back_and_forth.mp4`、`failure_using_spi.mp4`、`test_communication.mp4` |
| 论文 PDF | `20260807_RAS.pdf` |

注意：

- 远程视频依赖 `asset.jiayasen.top` 持续可访问；当前服务器已确认返回 `200` 且支持
  `Accept-Ranges: bytes`，可正常拖动进度条；
- 新增 4 段失败案例 / 早期测试视频目前为 HEVC（`hvc1`）编码，Safari、Windows 上的
  Edge（带 HEVC 支持）等可播放；如希望覆盖所有浏览器，建议在源站将其转码为 H.264；
- 页面首次加载不会请求视频（`preload="none"`），仅当用户点击播放或视频卡片进入视口
  时才从远程加载，减少首屏流量。

## 飞书交流群二维码

页面底部 Questions or collaboration 区域已展示飞书群（LeggedGym-Ex 交流群）二维码：

- 页面实际使用的裁剪后高清二维码：`static/agilepf/assets/media/feishu-qr.png`
  （640×640，由原始群海报 `static/agilepf/assets/figures/feishu_group_qrcode.png`
  裁出并保留白色静区；点击二维码可在灯箱中放大查看）；
- 原始飞书群海报保留在 `static/agilepf/assets/figures/feishu_group_qrcode.png`；
- 后续如需更换二维码，直接用新的方形二维码覆盖 `assets/media/feishu-qr.png`
  即可，无需改动 HTML（若换文件名，同步修改 `index.html` 中 `.qr-card` 的图片
  `src` 与按钮上的 `data-zoom-src`）。

## 与个人主页其它入口的联动

- `content/publication/agilepf/index.md` 的关联项目仍指向原 Agile-PF 项目文件夹，但该文件夹的
  `index.md` 现设置了 `external_link: /agilepf/` + `layout: redirect`；
- `layouts/_partials/functions/build_links.html` 的本地覆盖已支持 `external_link`，因此首页
  Recent Publications、`/publication/` 列表页和 publication 详情页里的 **Project** 链接直接
  指向 `/agilepf/`，不再显示旧项目页；
- `/projects/` 项目网格中的 Agile-PF 卡片通过 `external_link` 直接打开 `/agilepf/`；
- 旧项目页 URL `/projects/design-and-learning-based-control-of-agile-pf-an-agile-and-easy-to-reproduce-point-foot-biped-robot/`
  由 `layouts/_default/redirect.html` 做页面跳转（不再呈现原项目内容），更早的
  `/project/design-and-learning-based-control-of-agile-pf-an-agile-and-easy-to-reproduce-point-foot-biped-robot/`
  由 `static/project/.../index.html` 直接跳转到 `/agilepf/`。

## 关于 `agilepf.lupinjia.github.io` 子域名

GitHub Pages **不支持** `<something>.<username>.github.io` 这种子域名：

1. GitHub Pages 的自定义域名设置会拒绝以 `.github.io`、`.github.com`、`.github.page`
   结尾的 CNAME（提示 `You cannot use CNAMEs ending with github.io...`）。
2. `*.github.io` 泛域名 DNS 虽然会解析到 GitHub Pages，但 HTTPS 证书只覆盖一级
   `*.github.io`，无法匹配 `agilepf.lupinjia.github.io`，且 GitHub Pages 不会把该
   Host 绑定到任何仓库（实测 HTTP 返回 404、HTTPS 证书校验失败）。

GitHub Pages 上等价且可直接使用的是：

```
https://lupinjia.github.io/agilepf/
```

如果确实需要**独立子域名**（例如 `agilepf.jiayasen.top`），因为本站使用相对路径，
可以新建一个仓库（或任意静态托管），把 `static/agilepf/` 下的全部文件放到网站根目录：

1. 新建 GitHub 仓库并把 `static/agilepf/*` 推送到根目录。
2. 仓库 Settings → Pages → Source 选择 `main` 分支根目录；在 Custom domain 中填入
   `agilepf.jiayasen.top` 保存。
3. 在 `jiayasen.top` 的 DNS 服务商处添加一条 `CNAME` 记录：主机记录 `agilepf`，
   记录值 `lupinjia.github.io`（不要带仓库名）。
4. DNS 生效后等待 HTTPS 证书签发，再勾选 Enforce HTTPS。
5. 同时把 `index.html` 中的绝对地址 `og:url` / `og:image` / `twitter:image` 改成新域名。

## 视觉与配色（Tesla 风格体系）

页面采用与个人主页一致的 Tesla 风格设计系统（见仓库根目录 `DESIGN.md`）：
白底、扁平化、无阴影、无渐变、无卡片描边，仅主 CTA 使用 Electric Blue。

- 表面：`--white #ffffff` 与 `--ash #f4f4f4` 交替分区（Hero 为全屏机器人运动拼接图 +
  碳黑遮罩）；图片、视频与浅灰内容块使用 12px 圆角，按钮使用 4px 圆角。
- Hero 背景：桌面端 `assets/figures/robot-motion-collage.webp`（奔跑、30° 坡面、草地、
  台阶、抗扰与 7.5 kg 带载六种运动画面拼接），竖屏/移动端
  `assets/figures/robot-motion-collage-mobile.webp`（奔跑、抗扰、带载、草地四联竖幅）。
- 文字：`--carbon #171a20`（标题）、`--graphite #393c41`（正文）、
  `--pewter #5c5e62`（辅助信息）；浅色底上对比度足够阅读。
- 强调色：`--blue #3e6ae1` 仅用于 Hero 主按钮 `Paper (PDF)` 与焦点状态；
  次要按钮、成本条、结果表高亮列、资源和联系面板均使用白/浅灰/碳黑体系。
- 字体：系统无衬线（`-apple-system` / `Segoe UI` / `Arial` 等），字重仅 400/500；
  仅 BibTeX 代码与仓库名使用等宽字体。Hero 主标题 40px（移动端 28px），
  章节标题 32px（移动端 26px），正文 14–16px。
- 导航：固定顶栏浮于 Hero 之上（透明 + 白字），滚动后切换为磨砂白底；
  移动端折叠为全屏白色菜单。过渡统一为 0.33s，无位移动画。
- `favicon.svg`：碳黑 `#171a20` 圆角方块底，白色锐角几何「A」（对应 Agile-PF，也像两条张开的点足腿）与 Electric Blue `#3e6ae1` 横杠；`assets/media/og-image.jpg` 已同步为 Tesla 风格的 Hero 画面。

## 页面板块

- Hero：全屏机器人照片背景、论文信息、作者/单位、2 个主按钮（Paper (PDF) / Watch demo）与快捷链接（DOI / Code / Video / Hardware & BOM）；
- Full demonstration：完整演示视频、视频说明与 4 项关键指标；
- Abstract、Highlights；
- Demonstrations：9 段实验结果视频（循环自动播放，可点击放大）；
- Early tests & failure cases：3 个失败案例 + 1 个早期通信测试（循环自动播放，可点击放大）；
- Robot design（规格、BOM、成本构成）、Learning-based control（训练框架、电机响应对齐）；
- Results（对比表、训练曲线、仿真结果）、BibTeX（一键复制）；
- Open source 资源导航 + Questions or collaboration / 飞书群二维码位。

## 更新内容 / 媒体

- 文案与图表数值均来自论文 PDF 与补充演示视频；
- BibTeX 采用 Crossref 官方元数据（2027 年卷 207，article 105809）；
- 封面图由对应视频抽帧并转为 WebP 后放在本地，替换视频时如画面变化较大可同步更新封面；
- 新增或替换媒体时，注意同步修改 `index.html` 中的远程地址、`poster`、`data-src`。

## 本地构建与验证

遵循仓库根目录 `AGENTS.md`：

```powershell
# 需在 PATH 中提供 Hugo 0.164.0 extended 与 Go
hugo --minify --baseURL "https://lupinjia.github.io/"
npx pagefind --site public
```

本项目页面是纯静态 HTML/CSS/JS，不依赖 HugoBlox 模板；也可以直接预览：

```powershell
python -m http.server 8000 --directory static/agilepf
```
