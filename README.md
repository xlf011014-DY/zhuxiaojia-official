# 猪小夹 ZHUXIAOJIA · 官方品牌宣传网站

为福建泉州潮玩抓娃娃品牌「猪小夹」打造的蓝白品牌官网。  
**猪小夹，夹住快乐！**

- **在线访问（GitHub Pages）**：<https://xlf011014-dy.github.io/zhuxiaojia-official/>
- **GitHub 仓库**：<https://github.com/xlf011014-DY/zhuxiaojia-official>

项目使用 **React 19 + TypeScript + Vite 8 + 手写 CSS**，无后端、无付费密钥、无外部图片或运行时字体请求。包含真实门店照片、横竖屏自适应短片播放器、圣诞活动资讯、抖音账号悬停/点击二维码、微信与电话、加盟沟通入口，以及根据你提供的《躺平猪手册全案》整理上线的 **躺平猪 IP 图鉴** 新板块。

![猪小夹官网桌面端首屏](docs/preview-desktop.png)

![躺平猪 IP 图鉴 · 角色舞台](docs/preview-ip-spotlight.png)
![躺平猪角色图库](docs/preview-ip-poses.png)

## 快速开始

环境要求：Node.js `^20.19.0 || >=22.12.0`（推荐 Node.js 24），推荐使用 pnpm（仓库内包含 `pnpm-lock.yaml`）。

```bash
# 安装依赖
pnpm install

# 启动开发服务器（http://127.0.0.1:5173）
pnpm dev

# 类型检查
pnpm typecheck

# 本地生产构建（默认站点根路径 /，输出到 dist/）
pnpm build

# 本地预览生产构建（http://127.0.0.1:4173）
pnpm preview
```

也可以使用 npm：`npm install` 后执行 `npm run dev` / `npm run build` / `npm run preview`。

> **想自己改网站文字、换图片？** 请看专门的 [自主修改指南（docs/EDITING-GUIDE.md）](docs/EDITING-GUIDE.md)：包含 GitHub 网页直接改字、文字位置速查表、本机预览、各类图片替换对照表、首屏/IP 手册特殊说明与回滚方法。

## 首页内容

1. **吸顶导航**：真实品牌圆形标识 + 吸顶半透明导航（共 7 项：首页 / 品牌介绍 / 品牌IP / 潮玩精选 / 门店展示 / 活动资讯 / 联系我们）；移动端全屏菜单、当前栏目高亮、「寻找门店」按钮。
2. **Hero 首屏**：使用你指定的第三张品牌插画铺满整屏作背景（不再是左文右图布局），Lanczos + 轻量锐化放大到 1200 / 1800 / 2400 宽响应式版本，保持画面清晰。两只小猪与云朵被拆成 **7 个透明悬浮图层**（两只猪 + 5 组云朵/小装饰），鼠标在首屏内移动时产生最多约 14px 的轻微视差，云朵和角色另有缓慢的呼吸浮动；标题「猪小夹，夹住快乐！」、副标题和双 CTA 不再使用白色大面板，而是直接排在插画下方延续的 **蓝色留白** 上（深蓝字 + 蓝色/白色胶囊按钮），画面更轻、更完整。
3. **品牌介绍 ABOUT ZHUXIAOJIA**：真实毛绒货架照片、逐词点亮的品牌主张「让每一次开夹，都充满期待。」与四个品牌理念。
4. **躺平猪 IP 图鉴 BRAND IP MANUAL**（新增）：来自《猪小夹品牌 IP 全案手册》（躺平猪手册全案）的公开版内容：
   - 品牌图库角色舞台：透明底躺平猪骑滑板车大图 + 「弹指之间，乐享无限」；
   - 角色图库：6 个透明底角色姿态卡片（躺平 / 逛街 / 宅家 / 元气 / 礼物 / 发呆）；
   - 品牌延展：手册中的口号横幅、漫画海报、社交海报组与主题横幅原图；
   - 品牌色准：手册第 5 页取色的 `#5EB2E4` / `#2F5EAA` / `#FFFFFF` 与品牌态度宣言；
   - 品牌应用：手册中的手提袋、工作马甲、棒球帽效果图（明确标注为设计示意、非在售商品）；
   - 玩法说明：手册第 14 页的游戏三步、四条兑换说明与 A/B/C/D 会员套餐（¥79 / ¥159 / ¥229 / ¥299），并注明实际以门店现场公示为准。
5. **快乐体验**：抓娃娃乐趣、毛绒玩偶、礼品兑换、潮玩空间四张图标卡片。
6. **品牌短片 STORE IN MOTION**：「跟着镜头，逛一圈猪小夹」约 15 秒竖屏门店实拍；海报封面、自定义播放入口、原生进度条/音量/全屏控制；`preload="metadata"`，点击后才拉取完整视频。
7. **潮玩精选 TOY COLLECTION**：毛绒玩偶、潮玩手办、趣味玩具、兑换礼品四类不对称图片卡片，全部来自真实门店照片。
8. **门店展示 STORE EXPERIENCE**：四张真实门店图的非对称画廊，点击进入原生 `<dialog>` 大图预览；已展示真实地址、营业时间、电话，并自动启用高德地图导航链接。
9. **活动资讯 NEWS & EVENTS**：已发布真实的「圣诞活动｜把节日快乐夹个满怀」精选大卡（12月20日—24日，配真实圣诞门店现场图）；门店活动、新品上架仍保留友好空状态。
10. **联系我们 SAY HELLO**：深蓝品牌横幅。已按你的要求移除原先的说明段落，其余功能不变。
   - 「抖音官方号」可点击跳转官方抖音短链，鼠标悬停或键盘聚焦时浮现官方二维码卡片；
   - 「猪小夹主理人」可点击跳转抖音号搜索页，悬停或聚焦时浮现主理人二维码卡片；
   - 手机/触屏可点「二维码」按钮固定二维码，点空白处或按 Esc 收起；
   - 微信 `zh-I-yp` 一键复制；联系电话 `17359661633` 一键拨打；
   - 加盟沟通区块：联系主要负责人 `17359661633`。
11. **页脚**：品牌名称、口号、导航（含「品牌IP」）；抖音官方号/猪小夹主理人均为可点击链接，并有各自二维码按钮与悬停效果；同步展示微信与联系电话。最底部右下角加入了一个低对比度的「翎」字水印（`aria-hidden` 纯装饰，不参与点击，不遮挡版权行与「回到顶部」按钮）。

## 当前已配置的真实信息

以下均来自你后续补充的素材与消息，集中在 [`src/config/site.ts`](src/config/site.ts)：

| 项目 | 已配置值 |
| --- | --- |
| 门店地址 | 福建省泉州市晋江市池店镇龙池路1号C区C5 |
| 营业时间 | 10:00–22:00 |
| 联系电话 / 加盟沟通 | 17359661633（联系主要负责人） |
| 微信 | `zh-I-yp`（区分大小写） |
| 抖音官方号 | 抖音官方号 `91365475363`，点击跳转 <https://v.douyin.com/JPjBc-35FsQ/>，悬浮/聚焦显示第一张二维码卡 |
| 猪小夹主理人 | 抖音号 `73659109621`，点击跳转抖音号搜索页 <https://www.douyin.com/search/73659109621?type=user>，悬浮/聚焦显示第二张二维码卡 |
| 圣诞活动 | 分类「节日企划」，日期 `12月20日—24日`，配你提供的圣诞门店实拍图；详情与使用规则以门店现场公示为准 |

> **主理人跳转说明**：你只提供了抖音官方号的短链。主理人二维码卡片里的专属链接无法在本地解码为可核实地址，因此主理人入口目前点击后打开**抖音号 `73659109621` 的用户搜索页**（不是虚构的主页地址）；你之后如果提供主理人专属短链，只需替换 `contacts.douyin[1].href`。悬浮二维码仍是所给的第二张原卡。
>
> **圣诞活动说明**：仅采用你提供的现场照片与可辨认信息，没有编造年份、参与规则或额外优惠；图中价目/游戏币套餐与规则以门店现场公示为准。

## 躺平猪 IP 手册：上线内容与边界

你提供的《（已压缩）躺平猪手册全案(2).pdf》（21 页，封面标题《品牌 IP 全案手册》）原文件已归档到 [`source-assets/ip-manual/zhuxiaojia-brand-ip-manual.pdf`](source-assets/ip-manual/zhuxiaojia-brand-ip-manual.pdf)，**不进入 `public/` 与 `dist/`**，线上只展示整理后的公开版内容。所选原始角色、效果图与海报裁切也保存在 `source-assets/ip-manual/`，可重复生成网页资源。

| 手册中的内容 | 官网呈现方式 |
| --- | --- |
| 品牌图库 / 角色造型 | 滑板车主角大图 + 6 个透明底角色姿态卡片（全部来自 PDF 内嵌原图，白底已抠除） |
| 品牌口号 | 「弹指之间，乐享无限」「潮玩无界，快乐由我」「万般有趣，玩乐不止」「DON'T UNHAPPY」「一起玩，才有趣」等，以角色舞台、口号横幅、品牌态度卡呈现 |
| 品牌色准（第 5 页） | 三个色块与 hex：`#5EB2E4`、`#2F5EAA`、`#FFFFFF`（从 PDF 渲染页取色；文案中注明） |
| 品牌延展（海报、横幅、物料） | 漫画风主海报、六张社交海报拼贴、主题横幅、口号横幅，均为 PDF 原始画稿裁切，未重绘 |
| 品牌应用（手提袋 / 马甲 / 棒球帽） | 三张手册效果图；已标注「设计示意，非在售商品」 |
| 玩法与价目（第 14 页） | 游戏说明 3 步、兑换说明 4 条、会员套餐 A–D（100 枚 ¥79 / 220 枚 ¥159 / 330 枚 ¥229 / 450 枚 ¥299）；已注明来自手册，实际以门店现场公示为准 |

**没有上线的内容（有意省略）**：第 16 页「还差一点点，就可以和你见面啦」属于未开业预告，门店现已营业，不适合作为现状发布；VIP 持卡须知的极小字条款未逐字转录；「HAPPY DUCK / MAKEE AMUSEMENT / 独家·限定·正版」等模板或渠道字样没有作为品牌官方口号单独宣传；内部批注/编辑占位文字不发布。

**价格与规则说明**：套餐价格和兑换规则来自你提供的 PDF 第 14 页，不是编造信息；但它们可能随门店经营调整，页面多处标注「实际以门店现场公示为准」。正式对外使用前建议你确认当前套餐是否仍然有效；如需修改，只改 [`src/config/ipManual.ts`](src/config/ipManual.ts) 的 `playbook` 即可。

## 信息维护：只需修改一处配置

原有品牌文案、分类、图片替代文本、门店信息、联系方式、活动数据与待补充状态集中在 [`src/config/site.ts`](src/config/site.ts)；躺平猪 IP 图鉴的全部内容集中在 [`src/config/ipManual.ts`](src/config/ipManual.ts)。组件不硬编码地址、电话、活动或手册文字。

### 门店地址、营业时间与地图导航

当前 `siteConfig.store.info.address` 与 `hours` 已填写，`contacts.phone` 已填写，因此门店信息卡片与地图按钮处于启用状态。修改方式：

```ts
store: {
  info: {
    city: '福建 · 泉州',
    address: '福建省泉州市晋江市池店镇龙池路1号C区C5',
    hours: '10:00–22:00',
    mapUrl: '', // 可留空；会使用高德地图公开搜索链接
  },
},
contacts: {
  wechat: 'zh-I-yp',
  phone: '17359661633',
  // ...
},
```

- `address`、`hours`、`phone` 中任意一项被清空时，对应位置自动显示「待补充」或隐藏。
- 地址为空时「地图导航」自动禁用；地址非空时自动启用。未填 `mapUrl` 时生成无需 API Key 的高德地图搜索链接；需要精确门店点位时，把已核实的高德地图链接填入 `mapUrl`。
- 电话同时用于：门店信息「联系电话」、门店信息「电话咨询」、联系卡片「联系电话」、加盟沟通区块「主要负责人电话」、页脚「联系电话」。
- 微信同时用于：联系卡片微信复制行与页脚微信行。

### 抖音账号、链接与二维码

```ts
contacts: {
  douyin: [
    {
      role: '抖音官方号',
      handle: '@猪小夹官方号',
      id: '91365475363',
      href: 'https://v.douyin.com/JPjBc-35FsQ/',
      qr: officialDouyinQr, // ImageAsset，指向 public/images/contact/douyin-official-card.webp
    },
    {
      role: '猪小夹主理人',
      handle: '@猪小夹主理人',
      id: '73659109621',
      href: 'https://www.douyin.com/search/73659109621?type=user',
      qr: managerDouyinQr,
    },
  ],
  wechat: 'zh-I-yp',
  phone: '17359661633',
},
```

- `href` 控制点击跳转目标；`qr` 控制悬停/聚焦/点击「二维码」时浮现的卡片图；`role` 是页面上可点击的主文字，`handle` 与 `id` 显示在下方与浮层里。
- 联系卡片和页脚共用同一个 `DouyinQrEntry` 组件，所以两处行为一致：悬停、键盘聚焦、触屏/键盘点击二维码按钮、Esc 或外部点击收起。

### 发布真实活动 / 新品动态

`siteConfig.news.items` 当前包含一条真实的圣诞活动记录；后续可直接追加：

```ts
news: {
  items: [
    {
      id: 'unique-id',
      category: 'festival', // 'store' | 'new-arrivals' | 'festival'
      title: '已确认的活动标题',
      summary: '已确认的活动说明。',
      date: 'YYYY-MM-DD',       // 可选，仅在日期已确认时填写
      image: christmasActivityImage, // 可选，复用配置里已有的 ImageAsset
      href: 'https://…',        // 可选，仅填写真实可用的链接
      note: '活动规则说明（可选）',
    },
  ],
},
```

首条结果自动以大幅精选卡片展示。空状态文案在 `news.emptyStates` 中按分类维护；没有真实数据的分类继续显示空状态，不编造日期、价格或规则。

### 公司名称与备案号

编辑 `siteConfig.legal`：

```ts
legal: {
  companyName: '',
  icp: '',
  icpUrl: '',
  publicSecurityRecord: '',
},
```

只填写已确认的信息。当前为空，页脚仅显示品牌版权行，不渲染虚构的公司或备案信息。

## 图片、二维码与视频资源

### 目录结构

```text
source-assets/
  originals/                      # 保留的原始 JPG，不进入 public/ 与 dist/
    storefront-original.jpg
    store-wide-original.jpg
    gift-market-original.jpg
    plush-wall-original.jpg
    plush-friends-original.jpg
    hero-brand-banner-original.jpg # 第三张品牌插画原始文件（828×466）
    douyin-official-card.jpg      # 第一张抖音二维码卡片原图
    douyin-manager-card.jpg       # 第二张主理人二维码卡片原图
    christmas-activity-original.jpg
  video/
    brand-film-original.mp4       # 你提供的 HEVC 竖屏原片（不进入 dist/）
  ip-manual/                      # 《躺平猪手册全案》源文件与所选原始素材（不进入 dist/）
    zhuxiaojia-brand-ip-manual.pdf
    mascots/                      # 7 张手册角色原图（含 1 张透明底滑板车主角）
    posters/                      # 4 张手册海报/横幅/口号原稿裁切
    mockups/                      # 手提袋、马甲、棒球帽效果图
public/
  images/
    brand/                        # 真实门店招牌提取的 Logo、favicon、touch icon
    hero/                         # 首屏背景：1200/1800/2400 宽 WebP + 2400 JPEG 回退
      layers/                     # 7 张透明悬浮图层（pig-main、pig-box、5 组云朵）
    ip/
      characters/                 # 透明底角色：scooter-main + 6 个姿态
      posters/                    # 品牌延展海报 WebP
      applications/               # 品牌应用效果图 WebP
    store/                        # 门店照片响应式 WebP + JPEG 回退
    collection/                   # 潮玩精选真实裁切
    contact/
      douyin-official-card.webp / .jpg
      douyin-manager-card.webp / .jpg
    news/
      christmas-activity-640/900/1200/1600.webp + christmas-activity-1600.jpg
    og-cover.jpg                  # 1200 × 630 社媒分享封面
  media/
    zhuxiaojia-store-tour.mp4     # 网页版门店短片：720×1280 H.264 + AAC，约 5.2 MB
    zhuxiaojia-store-tour-poster.jpg
  fonts/                          # 自托管字体与 SIL OFL 许可文本
  favicon.ico
  apple-touch-icon.png
scripts/
  process-hero.py                 # Pillow + numpy：抠出首屏悬浮层并修复背景
  process-ip-assets.py            # Pillow + numpy：抠除角色白底，生成 IP 图鉴 WebP
  process-assets.py               # Pillow：生成门店、精选、二维码卡、圣诞图与 favicon
  process-video.ps1               # ffmpeg：生成 H.264/AAC 短片与海报
```

### 原图对应关系

| 原图 / 视频（`source-assets/`） | 用途 |
| --- | --- |
| `originals/hero-brand-banner-original.jpg` | **Hero 首屏背景插画**；`process-hero.py` 放大锐化、重建被前景遮住的天空并输出背景与 7 个透明图层到 `public/images/hero/` |
| `ip-manual/zhuxiaojia-brand-ip-manual.pdf` | **躺平猪 IP 图鉴**的内容来源；原 PDF 只存档在 source-assets，不直接发布 |
| `ip-manual/mascots/`、`posters/`、`mockups/` | 从 PDF 选出的角色原图、海报裁切与效果图；`process-ip-assets.py` 输出 `public/images/ip/` |
| `originals/storefront-original.jpg` | 门店画廊第 1 张；品牌圆形 Logo 从此图提取（首页首屏不再使用一左一右的门头照片布局） |
| `originals/store-wide-original.jpg` | 门店画廊第 2 张（重新构图避开旧促销与二维码立牌） |
| `originals/gift-market-original.jpg` | 门店画廊第 3 张；潮玩手办、趣味玩具、兑换礼品卡片裁切 |
| `originals/plush-wall-original.jpg` | 门店画廊第 4 张 |
| `originals/plush-friends-original.jpg` | 品牌介绍区、潮玩精选「毛绒玩偶」卡片 |
| `originals/douyin-official-card.jpg` | 「抖音官方号」悬浮/点击二维码卡片 |
| `originals/douyin-manager-card.jpg` | 「猪小夹主理人」悬浮/点击二维码卡片（含所给主理人照片） |
| `originals/christmas-activity-original.jpg` | 活动资讯精选大卡配图（圣诞活动现场） |
| `video/brand-film-original.mp4` | 品牌短片原始 HEVC 视频，仅保留源文件，不直接发布 |

Logo 直接取自真实门店招牌照片，经椭圆蒙版与轻微抗锯齿处理得到透明底版本，**没有重新绘制或替换品牌商标**。品牌名称采用真实「猪小夹 / ZHUXIAOJIA」，文字使用开源字体排版。

### 替换图片 / 二维码 / 圣诞活动图

1. 将新的原始照片按上表同名覆盖到 `source-assets/originals/`（建议保持原始分辨率与 JPEG 格式）。
2. 检查照片可公开使用；如包含清晰人脸、二维码、未授权促销信息，确认授权或调整处理。门店照片的模糊/裁切在 `scripts/process-assets.py` 的 `prepare_source()` 中；如需重新定位请同步修改坐标。
3. 在项目根目录安装 Pillow 后运行（会重生成门店图、潮玩裁切、Logo、favicon、两张二维码卡片与圣诞图；**不会覆盖首屏分层图和 IP 图鉴**）：

   ```bash
   python scripts/process-assets.py
   # 或
   pnpm assets
   ```

4. 在 [`src/config/site.ts`](src/config/site.ts) 中同步更新 `alt` 文案、画廊标题/说明、新闻标题/摘要/备注。如果只是同名同构图替换，通常无需改组件。正式构建前重新 `pnpm build`。
5. 画廊仍按四张照片设计；如需增减主画廊张数，请同步调整 `src/components/StoreGallery.css` 的网格规则。

### 替换首屏分层插画

首屏由「修复后的背景 + 7 个透明图层」组成，全部由 [`scripts/process-hero.py`](scripts/process-hero.py) 从 `source-assets/originals/hero-brand-banner-original.jpg` 生成：

```bash
python scripts/process-hero.py
# 或
pnpm assets:hero
```

- 脚本在 1800×1013 坐标系里按种子点识别两只猪与 5 组云朵，在 2400px 画布上导出透明 WebP；被滑板车猪挡住的 `XIAOJIA` 末尾 `IA` 会按同款字形自动克隆补回，避免视差移动时露出缺口。
- 若更换首屏插画或调整构图，请同步修改脚本顶部的 `LAYER_SPECS` 种子点，以及 [`src/components/Hero.tsx`](src/components/Hero.tsx) 里的 `LAYER_MOTION`（视差幅度、层级、浮动节奏）。几何位置会自动写入 [`src/config/heroLayers.generated.ts`](src/config/heroLayers.generated.ts)，不要手改该生成文件。
- 首屏文案位置、字号与移动端断点在 [`src/components/Hero.css`](src/components/Hero.css)；`prefers-reduced-motion` 或触屏设备上不启用鼠标视差。

### 更新躺平猪 IP 图鉴

- 原始 PDF 与所选素材在 `source-assets/ip-manual/`；替换 `mascots/`、`posters/`、`mockups/` 中同名文件后运行：

  ```bash
  python scripts/process-ip-assets.py
  # 或
  pnpm assets:ip
  ```

- 脚本以 Pillow + numpy 抠除角色白底并输出透明 WebP；标题、文案、色值、价格与说明统一在 [`src/config/ipManual.ts`](src/config/ipManual.ts) 维护。新增了 PDF 页面内容时，需要先把对应原图/文字整理进 `source-assets/ip-manual/` 与该配置，再重建。
- **字体提示**：`NotoSansSC-Variable.woff2` 是早先按旧页面文案裁剪的子集；本次 IP 图鉴新增的部分汉字不在子集中，会回退到系统中文字体（Windows 下通常为微软雅黑），截图中观感接近但并非完全同一套字形。若要求严格统一，请用完整 Noto Sans SC 重新生成包含当前全部文案的子集。

### 替换品牌短片

1. 将新视频覆盖到 `source-assets/video/brand-film-original.mp4`（当前为 720×1280、约 14.8 秒竖屏视频）。
2. 本机安装 ffmpeg 后运行重建脚本：

   ```powershell
   pwsh scripts/process-video.ps1
   # 可选：指定海报截取时间
   pwsh scripts/process-video.ps1 -PosterAt 2.0
   ```

   脚本会输出 `public/media/zhuxiaojia-store-tour.mp4`（H.264 + AAC，`faststart`，兼容 iOS/Safari/Chrome/Edge）与 `zhuxiaojia-store-tour-poster.jpg`。原 HEVC 文件在部分桌面浏览器不一定能播，所以只把它保留为源文件，不直接上线。
3. 如更换了视频内容，请同步更新 `siteConfig.film` 的标题、简介、章节标签与 `videoLabel`。

### 已做的隐私与素材处理

- 门店正面图两位工作人员的面部做了羽化模糊；店铺全景展示版重新构图，避开旧促销、人物与二维码立牌；礼品兑换区展示版/裁切版避开桌面二维码立牌。原始未处理门店照片不会复制到 `dist/`。
- 两张抖音二维码卡片（含主理人照片）与圣诞活动照片是在你后续明确要求后加入官网的，按原图使用；如后续不希望展示主理人个人照片，可将 `contacts.douyin[1].qr` 或对应原图替换。
- 其余开业游戏币促销海报、未要求使用的图片/视频未上线；页面仅使用你提供及确认的内容，不包含外部随机图库图片、虚构商品、库存数字、门店数量、统计数字或用户评价。
- 圣诞活动大卡中的活动价目/游戏币套餐为照片原文内容；页面摘要没有额外编造价格、年份或参与规则，并注明以门店现场公示为准。
- 《躺平猪手册全案》只发布上述整理后的公开版内容；原始 21 页 PDF 存放在 `source-assets/`，不进入 `dist/`。未开业预告页、VIP 持卡小字条款与编辑占位没有上线；手册中的周边效果图已标为设计示意、非在售商品；价格与兑换规则来自手册第 14 页并注明以门店现场公示为准。

## 字体、SEO 与 GitHub Pages 部署

- **字体**：标题使用 [得意黑 Smiley Sans](https://github.com/atelier-anchor/smiley-sans)，正文使用 Noto Sans SC（早期按页面文案裁剪的变量字体子集），英文标签与数字使用 Manrope。三者均以 SIL OFL 许可自托管，许可文本位于 `public/fonts/LICENSE-*.txt`。本次新增的 IP 图鉴含有部分子集之外的汉字，这些字会回退到系统中文字体（不影响阅读与布局，但与子集内字形可能略有差别）；如要求完全一致，可用完整 Noto Sans SC 重新生成包含当前全部文案的子集。
- **SEO**：`index.html` 包含标题、meta description、canonical、Open Graph / Twitter Card（绝对分享图地址）、主题色、图标、字体与首屏图片预加载；JSON-LD 为 `Organization + LocalBusiness`，包含真实地址、电话、营业时间、抖音官方链接，不含虚构信息。
- **GitHub Pages 自动部署**：工作流位于 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。推送到 `main` 分支后自动执行 `pnpm install --frozen-lockfile` → `pnpm build` → 上传并部署到 GitHub Pages。
  - 工作流构建时设置 `BASE_PATH=/zhuxiaojia-official/`，Vite 使用项目站点子路径；
  - 运行时的图片、二维码、海报、视频地址统一经 `src/utils/asset.ts` 的 `assetUrl()` 添加 base 前缀；
  - 页面 canonical / og:url 已指向 <https://xlf011014-dy.github.io/zhuxiaojia-official/>；
  - 仓库 Settings → Pages 的 Source 需为 **GitHub Actions**（已启用）。
- **本地构建**默认 `BASE_PATH=/`，不影响 `pnpm dev` / `pnpm preview`；如需在本地模拟 GitHub Pages 子路径：

  ```powershell
  $env:BASE_PATH='/zhuxiaojia-official/'
  pnpm build
  pnpm preview
  # 打开 http://127.0.0.1:4173/zhuxiaojia-official/
  ```

- **浏览器**：面向支持原生 `<dialog>`、IntersectionObserver、WebP、H.264 视频和现代 CSS 的 Chrome / Edge / Firefox / Safari 较新版本；不支持 WebP 的旧浏览器通过 `<picture>` 自动回退 JPEG。

## 交互与无障碍

- 语义化 `header / nav / main / section / footer`、唯一 H1、跳至主要内容链接、全站可见 `:focus-visible` 焦点样式。
- 所有内容图片均带集中配置的中文替代文本；装饰图像对读屏隐藏；图片带固有宽高避免布局偏移。
- 首屏主图 eager + `fetchpriority="high"`；其余页面图片懒加载；响应式 `srcset` + WebP；字体自托管。视频 `preload="metadata"`，点击播放后才传输正片。
- 移动端菜单、画廊大图使用原生 `<dialog>`：焦点陷阱、Esc 关闭、关闭后焦点返回触发按钮、打开时锁定页面滚动。
- 画廊支持点击缩略图打开、左右方向键切换、Home / End、Esc 关闭、上一张/下一张按钮与底部图片切换按钮。
- 抖音账号文字均为真实可点击链接；桌面悬停/键盘聚焦显示对应二维码，触屏或键盘可点击「二维码」按钮固定，Esc/点外部收起；二维码浮层通过 portal + fixed 定位，始终留在视口内。
- 首屏 7 个图层为纯装饰（`alt=""`、`aria-hidden`），基础插画保留完整中文替代文本；鼠标视差只在 `(hover: hover) and (pointer: fine)` 且未开启「减少动态效果」时启用，图层用 `transform: translate3d()` 逐层更新，指针离开后回正。
- IP 图鉴的角色、海报与应用图均有中文替代文本；价格卡片、规则与说明为真实可读文本而非图片文字；卡片悬停微动效与角色呼吸动效在 `prefers-reduced-motion` 下关闭。
- 复制抖音号/微信号带成功反馈与 `aria-live` 提示，并在 Clipboard API 不可用时回退到 `execCommand('copy')`。
- 品牌短片提供可聚焦的自定义播放入口与原生控件；播放后自动隐藏自定义遮罩，结束或播完可重新播放。
- 入场与滚动动效仅使用 `transform` / `opacity`（品牌主张的字色点亮除外），滚动观察使用 `IntersectionObserver`；系统开启「减少动态效果」时立即可见且不再平滑滚动。

## 已验证结果

以下检查在本地 Chromium 149 中进行（2026-12-25，针对最终生产构建）：

- `pnpm typecheck`：通过；`pnpm build`：通过（Vite 8.4.6）。
- 本轮「分层首屏 + 躺平猪 IP 图鉴」回归 QA：**38 / 38 项通过**，覆盖 9 个区块结构与 SEO、7 个透明图层的加载与文字避让、鼠标视差及指针离开回正、IP 图鉴 6 个角色 / 3 张延展海报 / 3 张应用图 / 3 色色值 / 3 步玩法 / 4 条兑换说明 / 4 档会员套餐（与 PDF 第 5、14 页逐项核对）、7 项导航与锚点高亮、1024 窄桌面导航不拥挤、联系区说明仍已移除、两处悬停二维码、复制/电话/加盟链接、门店信息、圣诞活动、短片播放、移动菜单 7 项、减动效与控制台无报错。
- 响应式扫描：**320–1920px 共 35 个宽度**（含断点两侧、手机、平板、桌面、宽屏）均无横向溢出；首屏 7 个图层在每个宽度都加载成功，且文案区位于所有悬浮图层下方（最小间距 9px）；人工查看了 320 / 390 / 768 / 1024 / 1440 / 1920 截图。
- GitHub Pages 自动部署成功（Run `51741749804`：build / deploy 均成功）；线上 <https://xlf011014-dy.github.io/zhuxiaojia-official/> 实测 HTTP 200：9 个区块、7 项导航、分层首屏（7 个图层解码成功）、IP 图鉴 14 张图片全部加载、4 档价格与 3 个色值正确、联系旧说明不存在、官方号二维码可弹出；无 4xx 响应或 console 报错。
- 可读性：主要文字/背景组合对比度达到 WCAG AA；详见验收报告。

更完整的记录、截图与说明见 [`docs/QA.md`](docs/QA.md)。

本轮新增预览图：[角色舞台](docs/preview-ip-spotlight.png) · [角色图库](docs/preview-ip-poses.png) · [色值与态度](docs/preview-ip-values.png) · [玩法与套餐](docs/preview-ip-playbook.png) · [手机端角色舞台](docs/preview-ip-mobile.png) · [新首屏](docs/preview-desktop.png) · [页脚「翎」水印（桌面）](docs/preview-footer.png) · [页脚「翎」水印（手机）](docs/preview-mobile-footer.png)

## 目录结构

```text
zhuxiaojia-official/
├── .github/workflows/deploy.yml  # push main → pnpm build → GitHub Pages
├── index.html                    # 页面入口、SEO、canonical、JSON-LD
├── public/
│   ├── fonts/                    # 自托管字体与许可文本
│   ├── images/                   # 首屏背景与 layers/、ip/ 图鉴、门店、潮玩、二维码卡片、圣诞活动、封面
│   ├── media/                    # 品牌短片 MP4 与海报
│   ├── favicon.ico
│   └── apple-touch-icon.png
├── scripts/
│   ├── process-assets.py         # 从原始 JPG 生成门店 / 精选 / 二维码 / 圣诞图
│   ├── process-hero.py           # 分层首屏：抠图、背景修复、生成透明图层与几何配置
│   ├── process-ip-assets.py      # 躺平猪 IP 图鉴素材处理
│   └── process-video.ps1         # 从原始视频生成 H.264 MP4 与海报
├── source-assets/
│   ├── originals/                # 保留的原始照片（不进入构建产物）
│   ├── video/                    # 保留的原始 HEVC 视频（不进入构建产物）
│   └── ip-manual/                # 躺平猪手册 PDF 与所选角色 / 海报 / 效果图源文件
├── src/
│   ├── components/               # 区块、Hero、IpManual、BrandFilm、DouyinQrEntry、Gallery 等
│   ├── config/site.ts            # 品牌、门店、活动、联系方式配置
│   ├── config/ipManual.ts        # 躺平猪 IP 图鉴内容配置
│   ├── config/heroLayers.generated.ts # process-hero.py 生成的图层几何
│   ├── hooks/                    # 复制反馈、滚动锁
│   ├── styles/global.css         # 颜色 / 字体 / 间距 token 与通用样式
│   ├── utils/                    # assetUrl、剪贴板、平滑滚动
│   ├── App.tsx
│   └── main.tsx
├── docs/                         # 预览截图与验收摘要
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts
```

## 仍待补充 / 可选补充

- 公司名称、ICP 备案号、公安备案号等法务信息未提供，页脚未显示（不编造）。
- 猪小夹主理人的抖音专属主页短链未提供，当前点击跳转抖音搜索其抖音号 `73659109621` 的用户页；二维码仍显示所给原卡。提供专属链接后替换 `contacts.douyin[1].href` 即可。
- 地图导航当前跳转到以真实地址生成的高德地图搜索链接；若需精确门店点位，可把核实后的高德分享链接填入 `store.info.mapUrl`。
- 除当前圣诞活动外，其他活动、新品上架暂无真实数据，对应分类保持友好空状态。
- 躺平猪手册的套餐价目（¥79 / ¥159 / ¥229 / ¥299）与兑换规则按 PDF 第 14 页上线，可能随门店经营调整；正式对外使用前建议确认现行套餐，并在 `src/config/ipManual.ts` 中更新。
- 首屏与角色图沿用原始插画/PDF 的分辨率；`process-hero.py` 与 `process-ip-assets.py` 可重新生成网页资源，但不会凭空增加原始细节。如以后有矢量或更高清源文件，替换 `source-assets/` 中对应原图后重跑脚本即可。
