# 猪小夹官网 · 自主修改指南（文字篇 + 图片篇）

这份指南写给「想自己改官网，但不想从零学编程」的你。  
**只改文字**最简单：直接在 GitHub 网页上改，提交后约 1 分钟自动上线。  
**换图片**分两种：换现成成品图（较简单）和换首屏分层图 / 整本 PDF（较复杂，建议先看对应章节或把新素材发来重做）。

- 线上网站：<https://xlf011014-dy.github.io/zhuxiaojia-official/>
- GitHub 仓库：<https://github.com/xlf011014-DY/zhuxiaojia-official>
- 自动部署记录：<https://github.com/xlf011014-DY/zhuxiaojia-official/actions>

> 原则：**改之前先小步试一次**。每次只改一两句，提交后看 Actions 是否变绿、刷新网站确认；不要一次改很多地方，出问题不好找。

---

## 0. 三种改法，先选一种

| 你想做的事 | 推荐方式 | 需要装软件吗 |
| --- | --- | --- |
| 只改几句话、标题、价格、电话 | **GitHub 网页直接改**（第 1 节） | 不需要 |
| 想边改边看效果，或一次改很多文字 | 本机 VS Code + `pnpm dev`（第 2 节） | 需要 Node / pnpm / Git（或 GitHub Desktop） |
| 换门店照片、角色图、海报、二维码卡、视频 | 本机替换源图 + 运行处理脚本 + 推送（第 3 节） | 需要 Python + Pillow + numpy；视频还需要 ffmpeg |
| 换首屏整张插画、把整本新 PDF 加进官网 | 建议把新素材发我重新分层 / 重新提取（第 3.2、3.3 节有说明） | — |

不改代码时，**线上旧版本一直保留**；只有 `main` 分支构建成功才会替换线上版本。所以改错了也不用慌，修好再提交即可。

---

## 1. 只改文字：GitHub 网页版（推荐，5 分钟）

不需要安装任何东西，手机/电脑浏览器都行。

1. 打开仓库：<https://github.com/xlf011014-DY/zhuxiaojia-official>
2. 点进要改的文件（最常用的是 `src/config/site.ts` 和 `src/config/ipManual.ts`）。
3. 点右上角 **铅笔图标（Edit this file）**。
4. 按 `Ctrl + F` 搜索原文字。例如搜「欢迎来到猪小夹」，就能找到：
   ```ts
   title: '欢迎来到猪小夹',
   ```
5. 只改**引号里的中文**，例如：
   ```ts
   title: '欢迎来到猪小夹！',
   ```
   不要改前面的 `title:`，不要删掉后面的逗号。
6. 滚动到页面底部，点绿色 **Commit changes…**
7. 在弹窗里：
   - 提交说明写一句好认的话，例如 `修改品牌介绍标题`；
   - 选 **Commit directly to the `main` branch**；
   - 点 **Commit changes**。
8. 等约 40–80 秒，打开仓库顶部 **Actions** 看最新一条：
   - 绿色勾 ✓：已经上线，回到官网按 `Ctrl + F5` 强制刷新即可看到；
   - 红色叉 ✗：构建失败，**线上仍显示旧版本**。点进失败记录看 `build` 步骤报错，通常是少了一个引号/逗号；改回去或修正后再提交一次即可。
9. 不确定改得对不对时，先把改动复制出来发给 AI 帮你检查。

### 1.1 文字位置速查表

**A. 主要页面文案 → `src/config/site.ts`**

| 网站位置 | 搜索字段 / 位置 | 说明 |
| --- | --- | --- |
| 导航菜单 | `nav: [` | 7 项菜单文字与跳转目标；保持 7 项最简单 |
| 首屏标题 | `hero.titleLines` | 默认 `['猪小夹，', '夹住快乐！']`。注意：**第二行最后 3 个字会自动做成蓝色胶囊**（当前是「快乐！」）；换标题时最好保留这个规律，或让 AI 调整 `Hero.tsx` 里的 `cutAt` |
| 首屏副标题、两个按钮 | `hero.subtitle`、`hero.primaryCta`、`hero.secondaryCta` | 副标题建议 20–30 个字以内 |
| 品牌介绍 | `about.title`、`about.paragraphs`、`about.pillars` | `statementLines` 是逐词点亮的短句，按词拆在数组里，修改时要保留每个词和引号 |
| 快乐体验四张卡 | `experience.title`、`experience.lead`、`experience.items` | 每张卡有 `title`、`text`；`icon` / `tone` 是图标和配色，一般不要改 |
| 品牌短片区 | `film.title`、`film.lead`、`film.chapters`、`film.playLabel`、`film.meta` 等 | 标题里的 `\n` 表示换行，不要删 |
| 潮玩精选 | `collection.title`、`collection.lead`、`collection.items` | 四张卡的 `title`、`english`、`blurb` |
| 门店展示 | `store.title`、`store.lead`、`store.gallery`、`store.introTitle`、`store.introText` | 门店图标题、标签、说明在 `gallery` 每项的 `title` / `tag` / `caption` |
| 门店地址 / 营业时间 / 地图 | `store.info.city`、`address`、`hours`、`mapUrl` | `mapUrl` 留空会自动按地址生成高德搜索链接；地址为空会显示待补充并禁用地图 |
| 活动资讯 | `news.items[0]`（当前圣诞活动） | `title`、`summary`、`date`、`note`；标题里的 `\n` 是换行。空分类文案在 `news.emptyStates` |
| 联系区标题与说明 | `contact.eyebrow`、`title`、`subtitle`、`douyinTitle`、`douyinNote`、`franchise` | 旧的长说明段落已按之前要求删除；这里改的是现在保留的短说明 |
| 微信 / 电话 | `contacts.wechat`、`contacts.phone` | 改这里会同步到联系卡片、门店信息、加盟电话和页脚（小红书文案里自动生成微信号/电话） |
| 抖音账号 | `contacts.douyin[0]`、`[1]` | 改 `role`（账号名称）、`handle`、`id`（抖音号）、`href`（点击跳转链接）。**二维码图片要另外换，见第 3 节** |
| 页脚 | `footer.blurb`、`footer.navTitle`、`footer.contactTitle` | 版权行里的品牌名与年份另有逻辑 |
| 页脚最底部右侧的「翎」水印 | `src/components/SiteFooter.tsx` 的 `<span className="footer__watermark">翎</span>` 与 `SiteFooter.css` 的 `.footer__watermark` | 低对比度装饰字，默认 `aria-hidden`；想改字就改 span 里的字，想隐藏就删掉整个 span（或改 CSS 透明度/位置） |
| 公司名 / 备案号 | `legal.companyName`、`icp`、`icpUrl`、`publicSecurityRecord` | 目前为空，页面不显示；有真实信息再填，不要编造 |

**B. 躺平猪 IP 图鉴 → `src/config/ipManual.ts`**

| 网站位置 | 搜索字段 | 说明 |
| --- | --- | --- |
| 板块大标题 / 引导语 | `title`、`lead`（文件开头） | 「认识一下，躺平猪」等 |
| 蓝色角色舞台 | `spotlight` | `titleLines`（两行大字）、`text`、`quote`、`chips`（三个口号胶囊） |
| 六个角色卡片 | `gallery.items` | 每项有 `tag`（小标签）、`title`、`text`；`image`/`width`/`height` 是图片信息，只有换图才动 |
| 口号横幅说明 | `sloganStrip.caption` | 横幅图片上的字是图片本身，不能靠这里改；要改需换图 |
| 品牌延展海报 | `extension.feature`（主海报）与 `extension.items`（两张并列） | 改 `tag`、`title`、`text`；图片上的字同理要换图 |
| 品牌色卡片 | `colors.title`、`colors.text`、`colors.swatches`、`colors.note` | 色块颜色由 `hex` 控制；`name`、`text` 可改；改色值同时改 `hex` |
| 品牌态度深蓝卡 | `attitude.title`、`slogans`、`aside`、`asideZh` | 可改口号 |
| 品牌应用三张图 | `applications.title`、`lead`、`items`、`disclaimer` | 改 `name`、`text`；`disclaimer` 建议保留「非在售商品」提醒 |
| 玩法说明 / 价格表 | `playbook` | `steps`（3 步）、`rules`（4 条）、`packages`（A–D 四档：`tier` 档位、`coins` 枚数、`price` 价格数字）。**价格、规则改后请保留「以门店现场公示为准」的说明** |
| 来源说明 | `sourceNote` | 标明内容来自《躺平猪手册全案》 |

**C. 浏览器标题、搜索结果、分享卡片 → `index.html`**

`src/config` 里改不到这些，它们写在 `index.html` 顶部：

- `<title>`：浏览器标签和搜索结果的大标题；
- `<meta name="description">`：搜索结果摘要；
- `og:title` / `og:description` / `twitter:title` / `twitter:description`：发到微信/抖音等平台的分享标题与简介；
- 文件底部 JSON-LD 里的 `"telephone"`、`"streetAddress"`、`"openingHours"`：给搜索引擎的门店信息。

**只要改了电话或地址，请把 `src/config/site.ts` 和 `index.html` 两处都同步改**；只改一处会出现「页面是新的、地图信息是旧的」。  
改标题/分享图时还要看第 3.5 节的分享封面。

**D. 少量固定按钮/无障碍文字在组件里**

「寻找门店」「查看门店信息」「扫码查看」「复制 / 已复制」「关闭图片预览」「上一张 / 下一张」「所在城市 / 详细地址 / 营业时间 / 联系电话」、手机菜单关闭/打开按钮的读屏标签等，写在 `src/components/` 的对应组件里。  
这些属于界面固定用语，一般不用改。必须改的话，用 VS Code 全局搜索（`Ctrl + Shift + F`）找到原词再改；它们不会出现在 `site.ts` 里。品牌名「猪小夹」在 `src/components/Brand.tsx`、`index.html` 以及 Logo 图片里也有，改品牌名属于大改，建议先找 AI。

### 1.2 编辑文字的四条语法铁律

1. **只改引号里的字**。不要改 `title:` 这类键名，不要删逗号、方括号 `[]`、花括号 `{}`。
2. **引号要成对**。整段用单引号 `'...'` 包着，里面就别再直接写英文单引号。例如 `DON'T` 要写成双引号包起来 `"DON'T UNHAPPY"`，或把撇号换成中文的 `’` / 用「」；否则会报错。
3. **保留换行和拆分规则**：
   - `\n` 是换行符，例如 `film.title`、`news.items[0].title`、`ipManual.spotlight.titleLines`；
   - `about.statementLines` 是逐词数组，每个词都要有自己的引号，别把两行合成一行；
   - 首屏标题第二行**最后 3 个字**自动做蓝色胶囊；换了不规律的字数，胶囊位置会变，必要时让 AI 改 `Hero.tsx`。
4. **不要改 `id`、`href`、`key`、`tone`、`icon`、`category` 这类英文标识**，除非你明确知道要改跳转/分类/样式。改文字只动中文值。

数组里的项目数也有讲究：角色卡按 6 个、品牌应用按 3 个、套餐按 4 个设计。只改文字没问题；想增减卡片数量，最好先让 AI 确认排版是否要调。

---

## 2. 在本机改 + 实时预览（适合改得多、想先看效果）

### 2.1 需要准备的工具

- **Git**（或更简单的图形工具 **GitHub Desktop**）
- **Node.js 24**（项目要求 `^20.19.0 || >=22.12.0`）
- **pnpm**（仓库自带 `pnpm-lock.yaml`）
- **VS Code**（推荐编辑器，打开文件夹即可；没有也可以用记事本，但注意保存为 UTF-8）
- 换图时另需：**Python 3 + Pillow + numpy**；视频需要 **ffmpeg**

### 2.2 第一次准备

1. 如果还没有本地副本：在 GitHub Desktop 里 `File → Clone repository → 选择 xlf011014-DY/zhuxiaojia-official`，保存到例如 `G:\deep\zhuxiaojia-official`（当前这台电脑已经有这个文件夹）。
2. 用 VS Code 打开该文件夹。
3. 打开终端（VS Code 里 `Ctrl + ~`），第一次先安装依赖：
   ```powershell
   cd G:\deep\zhuxiaojia-official
   pnpm install
   ```
4. 启动本地预览：
   ```powershell
   pnpm dev
   ```
   浏览器打开终端里显示的地址（默认 `http://127.0.0.1:5173`，以终端输出为准）。
5. 之后改 `src/config/...` 或组件里的文字，保存文件，浏览器会自动刷新。改完按 `Ctrl + C` 停止预览。
6. 提交前建议检查：
   ```powershell
   pnpm typecheck
   pnpm build
   ```
   两条都通过再发布。

> **当前这台电脑的备用命令**：如果终端提示找不到 `pnpm` / `python`，因为 Node 等工具装在 DSH 运行时目录里，可以用下面这组（直接整段复制运行）：
>
> ```powershell
> $node = 'C:\Users\hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe'
> $pnpm = 'C:\Users\hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs'
> Set-Location 'G:\deep\zhuxiaojia-official'
> & $node $pnpm dev
> ```
>
> 类型检查 / 构建：
>
> ```powershell
> & $node 'node_modules\typescript\bin\tsc' --noEmit
> & $node 'node_modules\vite\bin\vite.js' build
> ```
>
> 换图脚本使用的 Python：
>
> ```powershell
> $py = 'C:\Users\hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
> & $py 'scripts\process-assets.py'
> & $py 'scripts\process-hero.py'
> & $py 'scripts\process-ip-assets.py'
> ```

### 2.3 发布到线上

1. 用 GitHub Desktop：左下角填写一句提交说明 → **Commit to main** → **Push origin**。
2. 或用终端：
   ```powershell
   git add -A
   git commit -m "修改首页文案"
   git push origin main
   ```
3. 等 Actions 变绿后，在官网按 `Ctrl + F5` 强制刷新。通常 40–90 秒。
4. 如果本机 `git push` 卡住/要求登录：优先用 GitHub Desktop 登录推送，或让 AI 协助。

**不要直接改 `dist/` 文件夹**：它是构建产物，下次自动部署会被覆盖；改源代码后由 GitHub Actions 重新生成。

---

## 3. 换图片

先记住一条：官网上的图片分两类：

- **有处理脚本的**（门店、潮玩、活动、二维码、Logo、首屏、IP 图鉴）：优先换 `source-assets/` 里的源图，再运行脚本生成到 `public/images/`；
- **单张成品图**（例如分享封面 `og-cover.jpg`）：直接覆盖 `public/` 里的同名文件即可。

不管哪种，**换了图要检查 `alt` 文字**（给看不到图的人和搜索引擎看的描述），别让旧描述配新图。

### 3.1 对照表：什么图放在哪、跑什么命令

| 网站位置 | 要替换的源文件（`source-assets/`） | 运行命令 | 还要改哪里 |
| --- | --- | --- | --- |
| 门店展示 4 张图 + 品牌介绍配图 + 潮玩精选 4 张裁切 + 圣诞活动图 + 抖音二维码卡 + Logo/favicon | `originals/` 下的 `storefront-original.jpg`、`store-wide-original.jpg`、`gift-market-original.jpg`、`plush-wall-original.jpg`、`plush-friends-original.jpg`、`christmas-activity-original.jpg`、`douyin-official-card.jpg`、`douyin-manager-card.jpg` | `pnpm assets`（即 `python scripts/process-assets.py`） | `src/config/site.ts` 对应图片的 `alt`、图注 `caption`、活动标题/日期；Logo 来自 `storefront-original.jpg` 的圆形招牌 |
| 首屏整张蓝色插画 + 7 个悬浮层 | `originals/hero-brand-banner-original.jpg` | `pnpm assets:hero`（即 `python scripts/process-hero.py`） | `src/config/site.ts` 里 `heroBannerImage.alt`；**分层位置见 3.2，构图不同需重调种子点** |
| 躺平猪 IP 图鉴：角色 / 海报 / 应用效果图 | `ip-manual/mascots/`、`ip-manual/posters/`、`ip-manual/mockups/` 里的同名文件 | `pnpm assets:ip`（即 `python scripts/process-ip-assets.py`） | `src/config/ipManual.ts` 对应 `alt`、标题与说明；**新增 PDF 页不会自动生成，见 3.3** |
| 品牌短片视频与海报 | `video/brand-film-original.mp4` | `pwsh scripts/process-video.ps1`（需 ffmpeg） | `site.ts` 的 `film.title`、`lead`、`chapters`、`duration`、`poster`、`videoLabel`；若视频时长/画面变了要改 `duration` 等 |
| 社媒分享封面（发微信/抖音链接时显示的图） | 没有源图脚本，直接覆盖 `public/images/og-cover.jpg` | 不需要跑脚本 | 建议 1200×630；`index.html` 的 `og:image` / `twitter:image` 已是这个路径，一般不用改 |
| 品牌圆形 Logo / favicon / 桌面图标 | `originals/storefront-original.jpg` 自动提取（固定裁切框） | `pnpm assets` 会一起重建 | 如只换 Logo：也可直接替换 `public/images/brand/logo-mark.webp`、`logo-mark.png`、`favicon-32.png`、`favicon-64.png`、`public/favicon.ico`、`public/apple-touch-icon.png` |

> 运行脚本前，先在项目根目录安装处理库（一次即可）：
> ```powershell
> pip install pillow numpy
> ```
> 没有 `pip` 或安装失败时，把报错发给 AI 处理。

### 3.2 换首屏插画（最特殊，请先读）

首屏不是一张普通图片，而是「修复后的背景 + 7 个透明图层」，所以**不能只把一张新图丢进去就完事**。

- **新图构图与现在差不多**（同样的蓝色底、两只猪、云朵大致位置，只是配色/字样变化）：
  1. 把你的新图覆盖为 `source-assets/originals/hero-brand-banner-original.jpg`；
  2. 运行 `pnpm assets:hero`；
  3. 打开 `pnpm dev` 预览：看 7 个图层是否正好对齐、鼠标移动/离开时是否露出破洞或双重影子；
  4. 检查 `src/config/site.ts` 里 `heroBannerImage.alt` 和 `index.html` 里首屏 `<link rel="preload" ...>` 指向的文件是否仍是 `hero-brand-banner-*`（我们当前用的就是这组文件名，不用改）。
- **新图构图完全不同**（例如换了一幅没有两只猪的插画，或者角色位置全变了）：
  - 脚本是按坐标种子点找两只猪和云朵的（`scripts/process-hero.py` 顶部 `LAYER_SPECS`），构图变了会找不到、切错或抠出多余部分；
  - 视差幅度和层级在 `src/components/Hero.tsx` 的 `LAYER_MOTION`；
  - **建议把新图直接发我，我按新图重新拆分图层、补背景和调视差**。这是设计级改动，不建议自己硬改。
- **不要手改 `src/config/heroLayers.generated.ts`**：它每次运行 `process-hero.py` 都会被重写，位置由脚本自动计算。
- 如果暂时不想做分层、只想换一张静态首屏，也属于代码改造（要移除图层逻辑与 `layers` 目录），建议找 AI 做，不按普通换图处理。
- 首屏原图宽高比是 **828:466**，建议保持同比例、长边至少 1200–1600px，避免被裁掉左右或上下。

### 3.3 换躺平猪 IP 图鉴素材 / 加新 PDF 内容

- **只换现有位置的图片**：把新图按同名覆盖到 `source-assets/ip-manual/` 对应文件夹，然后运行 `pnpm assets:ip`，再在 `src/config/ipManual.ts` 更新 `alt`、标题和说明。
  - `mascots/*.png`：六张白底角色图（脚本会自动抠掉白色背景）；`scooter-main.png` 是透明底主角大图；
  - `posters/*.png`：品牌延展海报/横幅裁切；`mockups/*.jpg`：手提袋、马甲、棒球帽效果图；
  - 新角色图请保持**黑色粗描边、纯白背景、角色完整不被裁**，否则抠图可能不干净；透明底主角图请保持 RGBA 透明背景。
- **新增整页 PDF 内容**：目前不是自动把 PDF 转成网页。PDF 里适合公开的页面需要先提取/裁切/转成图片、整理文字，再放进 `source-assets/ip-manual/` 与 `src/config/ipManual.ts`。原 PDF 只是归档在 `source-assets/ip-manual/zhuxiaojia-brand-ip-manual.pdf`。**把新 PDF 或想加的页发我，我来判断哪些适合上线、重新裁图与排版。**
- 注意：手册里的**周边效果图不是实际在售商品**；`applications.disclaimer` 建议保留。套餐价目、规则在 `playbook` 中，已注明「实际以门店现场公示为准」，改价格时请保留提示并确认是当前真实价格。

### 3.4 换照片类图片（门店 / 潮玩 / 活动）的额外注意

`scripts/process-assets.py` 里有几处**按原图坐标写死的处理**，换图时要特别留意：

- `storefront-original.jpg`：会按固定椭圆坐标模糊两位工作人员的脸，并从固定矩形裁出圆形 Logo。新门头图人物位置/招牌位置变了，这个脚本可能模糊错位置或裁错 Logo。
- `store-wide-original.jpg`：会自动裁切 `(780, 100, 2364, 760)` 来避开旧促销与二维码立牌。新图构图不同要改这个坐标。
- `gift-market-original.jpg`：会裁掉桌面二维码/促销区域，并裁出「潮玩手办 / 趣味玩具 / 兑换礼品」三张卡片；坐标写死。
- `plush-friends-original.jpg`：同时用于品牌介绍图和「毛绒玩偶」卡片；裁切坐标写死。
- 其他门店照片会按原比例缩放并生成多尺寸 WebP。

**建议做法：**

1. 新照片尽量保持与旧图相近的构图和像素尺寸（原图尺寸可在 `source-assets/originals/` 查看）；同名覆盖后先跑 `pnpm assets` 看生成结果。
2. 构图差很多时，别直接套旧坐标：要么先把新图裁成合适构图，要么让 AI 帮你改脚本里的裁切/模糊坐标。  
3. 运行后检查 `public/images/store/`、`collection/`、`news/` 里生成的文件是否正常，再 `pnpm dev` 看页面。
4. 在 `src/config/site.ts` 更新对应的 `alt`、图注、标题与日期。

**另一种简单粗暴的换法（仅适合已经自己裁好的成品图）**：不跑脚本，直接把做好的图片覆盖到 `public/images/...` 下同名文件。但要注意：

- 多尺寸图（如 `storefront-640.webp / 900 / 1200 / 1600`）**必须全部替换**，并一并替换对应的 `-1600.jpg` 回退图，否则浏览器可能拿到旧尺寸；
- 宽高比最好与原来一致；若比例变了，还要改 `site.ts` 里对应 `ImageAsset` 的 `width` / `height`；
- 图标、Logo 文件名大小写要完全一致；
- 如果覆盖的是 `public/images/storefront-*`，下次运行 `pnpm assets` 会被脚本重新生成的结果覆盖回来。所以长期维护还是建议改源图 + 重跑脚本。

### 3.5 图片规格与素材合规小贴士

- 门店/潮玩照片：建议长边 1600–2400px，JPG 原图；单张最好不超过几百 KB 到 1–2 MB；脚本会输出 WebP + JPEG 回退。
- 首屏原图：保持 828:466 比例。
- 角色/贴纸：白底 + 黑色完整描边；主角透明底用透明 PNG。
- 分享封面：`public/images/og-cover.jpg`，固定 1200×630。
- 视频：通常是 720×1280 竖屏 MP4（H.264/AAC），脚本用 ffmpeg 处理；换视频后要同步封面截帧时间、时长、简介。
- 不要上传未授权图片、他人肖像或含未打码二维码/旧促销的店内照片；门店工作人员脸部处理规则见 `scripts/process-assets.py` 说明。
- **图片上的字（海报、插画、二维码、Logo）不会随网页文字自动改变**；要改图片上的内容只能换图。价格/活动规则截图类图片如果已过期，也不要继续用。

---

## 4. 发布后检查与回滚

### 每次改完的 5 步检查

1. GitHub Actions 最新运行是绿色 ✓（build 和 deploy 都成功）。
2. 打开线上地址，按 `Ctrl + F5` 强制刷新，确认改的文字/图片出现了。
3. 手机模式（浏览器 F12 → 手机图标，或直接用手机）再看一遍：尤其标题、按钮、价格卡有没有被挤出去。
4. 如果改了联系方式：点一下电话 / 复制微信 / 二维码 / 地图，确认都对应新信息。
5. 如果改了价格/活动：确认日期、价格、规则与「以门店现场公示为准」说明都对。

### 改坏了怎么回滚

- 小改错：把刚才改的那句改回原样，再提交一次即可（线上会重新部署旧内容）。
- 大改错：打开 GitHub 仓库的 **Commits** 页面，找到改动前的提交，点 `...` → **Revert**（或让 AI 帮你恢复）；**不要强制推送（force push）**。
- Actions 红色叉时：线上保留的是上一个成功版本，不会展示坏页面；先修构建错误即可。

---

## 5. 常用命令速查

```powershell
cd G:\deep\zhuxiaojia-official

pnpm dev                 # 本地开发预览（改文字自动刷新）
pnpm typecheck           # 只检查 TypeScript 语法/类型
pnpm build               # 本地生产构建（输出到 dist/）
pnpm preview             # 预览本地构建结果
pnpm assets              # 门店/潮玩/活动/二维码/Logo 图片重建
pnpm assets:hero         # 首屏背景 + 7 个透明图层重建
pnpm assets:ip           # 躺平猪 IP 图鉴角色/海报/应用图重建
pwsh scripts/process-video.ps1   # 品牌短片与封面重建（需 ffmpeg）
git status               # 看自己改了哪些文件
git add -A
git commit -m "说明你改了什么"
git push origin main     # 推送后 GitHub Actions 自动上线
```

## 6. 遇到问题，把这 4 样发给 AI

1. 你想改的原文 + 想改成什么；
2. 你改的是哪个文件（或截图）；
3. 报错截图/Actions 红色日志（最关键的是 `build` 步骤里最后几行）；
4. 如果是换图：原图/新图文件，以及你想放在网站的哪个位置。

这样基本可以一次定位并修好。若只是改一句文案，按第 1 节在 GitHub 网页改最省事；换图或改首屏/PDF，欢迎直接把素材发来，我帮你处理成正确的文件与尺寸。
