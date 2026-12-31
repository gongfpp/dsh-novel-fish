# 公开发布记录

## 1.4.1：适配 DSH 0.4（2026-12-31）

- 范围：只放宽宿主版本声明（`engines.dsh` 增加 `|| >=0.4.0-0 <0.5.0-0`）并让宿主契约探针适配 DSH 0.4 的客户端模块系统；功能、阅读行为、书库、进度与浏览器 bundle 与 1.4.0 相同。实测覆盖 DSH `0.4.0-rc.1` 与 `0.4.0-rc.2` 的隔离 profile（设置页完整渲染、宿主加载与 HTTP 接口，无运行时错误），并在 `0.4.0-rc.2` 的 npm 安装与桌面 asar 两种布局上跑通 7 项宿主契约探针（`0.2.2-rc.1` 旧路径同时复跑通过）。
- 发布前校验：`node scripts/build.mjs` 后 `lib/client.js` **1205870 字节**、SHA-256 `8df1162b2ebf151a315380afa8b5e0c49133cf98dd3cb57477b8705be3cae42c`（与 1.4.0 一致）；`node --test test/*.test.js tests/*.test.js` 为 **192 项、191 通过、0 失败、1 跳过**。main 推送后 CI（[runs/52958363432](https://github.com/gongfpp/dsh-novel-fish/actions/runs/52958363432)）`verify` 与 `host-contracts` 两项作业通过，契约宿主 `0.4.0-rc.2`。
- [GitHub Release v1.4.1](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.4.1) 已于 `2026-12-31T11:44:37Z` 正式公开，非草稿/预发布；标签 `v1.4.1`（附注标签）固定源码提交 `5c9ccb0c6467f4b96042bf9183249988007c2734`。
- 安装包 `gongfpp-dsh-novel-fish-1.4.1.tgz`：1368516 字节，SHA-256 `1119a0a5147d189873fa4f12b3721211656faa88aee5dcbb5e60aac5fcff9ec1`，23 个文件；源码 ZIP `dsh-novel-fish-source-1.4.1.zip`：4748988 字节，SHA-256 `983bac3bd4c7b65c94ccc5fff57b670d77cd9125d666dd36ce49e8ef111b196e`；`SHA256SUMS.txt` 197 字节，SHA-256 `a336cb6b5865be1e46d63d4a05a6473248a0d4ada07c658fdc867691ea945c00`。Release API 返回的三个附件 `digest` 与本地文件 SHA-256 一致。
- 自建索引追加 1.4.1：`publishTimestamp` 1798717477 来自实际 Release 时间，`source.commit` 固定为 `5c9ccb0c6467f4b96042bf9183249988007c2734`，`engines.dsh` 与包内声明一致；历史条目不改写。
- npm：本轮本机 npm 凭据失效（`npm whoami` 返回 401，`npm publish` 以 404 拒绝），1.4.1 **尚未发布到 npm**，npm `latest` 仍为 1.4.0。凭据恢复后需用上面的冻结 tgz 补发并回填本节与 [回执](evidence/public-release-141-result.json)。
- 未验证范围：未在真实 DSH 桌面/Web 上重做阅读交互端到端验收；未重跑 README 标签、固定提交与 DSH 安装命令的隔离安装；未做市场卡片 GUI 实拍。
- [结构化发布回执](<evidence/public-release-141-result.json>)。

## 1.4.0：鼠标滚轮翻页与按章节跳转（2026-12-28）

- 范围：新增可选的「鼠标滚轮翻页」（默认关闭，在「设置 → 聊天内阅读」开启；正文先原生滚到底，边界后继续滚动才翻页，触控板惯性增量与鼠标刻度在锁定窗口内只翻一段，首尾、关闭开关或框外不滚动拦截页面）；「调整进度」按章节跳到章首（选章只回填段落号，点「更新进度」才生效，无章节信息的书仍可手填）；并包含 1.3.0 之后的导入与书库恢复修复（书库持久化设置为空或含旧字段时恢复可用阅读设置、IndexedDB 读取失败不再多出未处理异常、统一 EPUB 解析器版本）。README 与插件市场改用四张新的真实截图，记录见 [release-140-screenshots.json](<evidence/release-140-screenshots.json>)。
- 发布前校验：`node scripts/build.mjs` 重建后 `lib/client.js` **1205870 字节**、SHA-256 `8df1162b2ebf151a315380afa8b5e0c49133cf98dd3cb57477b8705be3cae42c`，与截图记录中的 bundle 哈希一致，提交后无漂移；`node --test test/*.test.js tests/*.test.js` 为 **192 项、191 通过、0 失败、1 跳过**。main 推送后 CI（[runs/52215288406](https://github.com/gongfpp/dsh-novel-fish/actions/runs/52215288406)）`verify` 与 `host-contracts` 两项作业通过。
- [GitHub Release v1.4.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.4.0) 已于 `2026-12-28T03:16:01Z` 正式公开，非草稿/预发布；标签 `v1.4.0`（附注标签）固定源码提交 `33c214c8598a14662b9ccff3400b762e04d6b72c`。
- 安装包 `gongfpp-dsh-novel-fish-1.4.0.tgz`：1373797 字节，SHA-256 `919a255d77d2741c309172a52557f6d429c88d3e61b8ed1affb2de73c8f0c504`，23 个文件；源码 ZIP `dsh-novel-fish-source-1.4.0.zip`：4743257 字节，SHA-256 `f4b7fe8fa2b1567b49ce27cc1d1530bc652724c387846b2ea652ede795a4d1a4`；`SHA256SUMS.txt` 197 字节，SHA-256 `cdc0538cbc2d37a34996df01ec1ce0597d3ddc9f1c47ce0a44e873bb87fedec3`。三个附件匿名下载均 HTTP 200、逐字节匹配（源码 ZIP 首次 curl 传输被截断，重试后 4743257 字节且哈希一致，`gh release download` 同样一致）。
- 自建索引追加 1.4.0：`publishTimestamp` 1798427761 来自实际 Release 时间，`source.commit` 固定为 `33c214c8598a14662b9ccff3400b762e04d6b72c`，`engines.dsh` 与包内声明一致；同时补入此前遗漏的 1.3.0 条目（`publishTimestamp` 1797262715 来自 `2026-12-14T15:38:35Z` 的 Release 时间，`source.commit` `81df66864dbc9ef677feaaeae9a0ff0ebeca6fc0`，engines 按 v1.3.0 的 `package.json`）。
- **npm 1.4.0 已公开发布**：发布的是 GitHub 的同一个冻结 tarball，registry 时间 `2026-12-28T03:18:48.326Z`，`latest` 已指向 1.4.0；匿名下载 1373797 字节、SHA-256 与 GitHub 附件完全一致；`shasum`（SHA-1）`1eb3f0b2d746bdb21b319287b148d5020445c506`、`integrity` `sha512-ORabGrd4+zgElkjzCRGc5N3avchcj9sx909nCQYG2GyeOywUMibgQ9i1/SCKpaoGcpm0Js0/Z4eJvl/QK1/3mw==`、23 个文件、解包 2574978 字节。在独立临时 prefix 用 `npm install @gongfpp/dsh-novel-fish@1.4.0` 得到 1.4.0，bundle SHA-256 等于 `8df1162b…`（首次因本机 npm 缓存旧 packument 报 notarget，换独立缓存重试通过）。
- 未验证范围：没有在真实 DSH 桌面/Web 上重做滚轮翻页与章节跳转的端到端交互验收；四张截图来自隔离 profile 的本地构建，bundle 哈希与发布包一致。未重跑 README 标签、固定提交与 DSH 安装命令的隔离安装；未做市场卡片 GUI 实拍。
- [结构化发布回执](<evidence/public-release-140-result.json>)。

## 1.3.0：适配 DSH 0.3（2026-12-14）

- 声明范围为 `>=0.2.1-rc.2 <0.3.0-0 || >=0.3.0-0 <0.4.0-0`。在 DSH `0.3.0-rc.1` 验证了宿主加载、设置页和思考区阅读框。
- [GitHub Release v1.3.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.3.0) 与 npm 的 `@gongfpp/dsh-novel-fish@1.3.0` 已公开。标签指向 `81df66864dbc9ef677feaaeae9a0ff0ebeca6fc0`。当时核对的安装包为 825,653 字节，两处的安装包内容一致。
- 此后本地分支的修复记在 [更新记录](../CHANGELOG.md)；上面的安装包和宿主验收对应 1.3.0 的公开版本。
- 自建索引当时遗漏 1.3.0，已于 1.4.0 发布时补入条目（`publishTimestamp` 1797262715，`source.commit` `81df66864dbc9ef677feaaeae9a0ff0ebeca6fc0`）。

## 1.2.3：阅读框里的「上一段」（2026-12-10）

- 范围：① 阅读框标题行新增「上一段」，退回到本区域上一页并同步回退该区域进度（按当前书的顺序取上一段，按 `segmentIndex` 精确定位，不依赖进度改动后偏移），框内滚动位置回到页首；停在开篇第一页时按钮置灰。② 新区域展开默认不再显示「正在读取」并把框缩到空白：正文航路返回 `pending` 时只在已有正文处独立显示提示行、保留上一页正文直到新段落就绪（框高度随内容走，且只在正文区域已承载内容时启用，避免跨场景闪烁）。阅读模型 `ready` 视图新增 `canContinue`/`canPrevious`；换页后框内滚动位置回到第一行。
- 发布前校验：`node scripts/build.mjs` 重建后 `lib/client.js` **1344132 字节**、SHA-256 `66458b97b352915aebd562bcb701b08accb52d6438939a9664c6356d27b2e214`；`node --test test/*.test.js` 为 **169 项、168 通过、0 失败、1 跳过**（新增「上一段」标题行与首段禁用两条覆盖）。main 推送后 CI（[runs/48357157701](https://github.com/gongfpp/dsh-novel-fish/actions/runs/48357157701)）`verify` 作业通过。
- [GitHub Release v1.2.3](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.2.3) 已于 `2026-12-09T18:14:38Z` 正式公开，非草稿/预发布；标签 `v1.2.3`（附注标签）固定源码提交 `753d0c6b5e81e16548f36df8c661c66a44784144`。
- 安装包 `gongfpp-dsh-novel-fish-1.2.3.tgz`：825224 字节，SHA-256 `f1e2cc151710cf1400d8941a3836e932f84019357ea73217cd17f2c81085621a`，18 个文件；源码 ZIP `dsh-novel-fish-source-1.2.3.zip`：4390527 字节，SHA-256 `66945b567648113a03ea6f7b0a3997135b8a231d1dc4ca899bf3b9554497e8f0`；`SHA256SUMS.txt` 197 字节，SHA-256 `910be1a27a1adef7b79e933127a3e7ab9faeb1ca4b61edafa6f80fed77a1bd41`。三个附件匿名下载均 HTTP 200、逐字节匹配。
- 自建索引追加 1.2.3：`publishTimestamp` 1796840078 来自实际 Release 时间，`source.commit` 固定为 `753d0c6b5e81e16548f36df8c661c66a44784144`，`engines.dsh` 与包内声明一致；历史条目不改写。
- **npm 1.2.3 已公开发布**：发布的是 GitHub 的同一个冻结 tarball，registry 时间 `2026-12-09T18:16:36.896Z`，`latest` 已指向 1.2.3；匿名下载 825224 字节、SHA-256 与 GitHub 附件完全一致；`shasum`（SHA-1）`80405a6af68fe8372b140c9a18f76aac2769a694`、`integrity` `sha512-D4xbzXp5Unt6c86VJZRbkJUTfJQUtXS9jaM+ap6AmnK7nJYGsFt4+CtpF/egNU1DJdT7CetKFiNvfjTijkWgpA==`、18 个文件、解包 2116414 字节。
- 在独立临时 `DSH_HOME` 的空 profile 中，用 npm 固定版本、README 的标签 spec、公开下载的 tarball 三条路线安装，均得到 1.2.3，浏览器 bundle SHA-256 全部等于 `66458b97…`。不改日常 profile、不发起模型请求。
- 未新增真机截图：本版只改标题行按钮与高度策略，沿用 1.2.2 的真实截图；桌面 profile 已由用户确认安装 1.2.3，刷新后自行验收按钮手感。
- [结构化发布回执](<evidence/public-release-123-result.json>)。

## 1.2.2：阅读框自适应高度与翻页从第一行开始（2026-12-02）

- 范围：阅读框不再固定 `min(60vh, 32em)` 高度，改为高度跟正文走、上限 `70vh`——短页不留空白，长页在框内滚动；点「下一段」时正文换了内容就把框内滚动位置回到页首，新的一页从第一行开始；翻页途中上一页正文留在原处直到新段落就绪，不会先闪一行「正在读取」把框缩矮、让外层滚动位置被夹取。框内的书名、章节、进度与「下一段」布局不变。
- 发布前校验：`node scripts/build.mjs` 重建后 `lib/client.js` **1342206 字节**、SHA-256 `2e7ff8ed1fe3033704a1d1974fc4b888230f2cf1b1d40bb2016faf9f9b004f19`，与提交后工作树一致；`node --test test/*.test.js` 为 **167 项、166 通过、0 失败、1 跳过**（新增「翻页时上一页正文留到新段落就绪」与「换页把正文滚回页首」两条覆盖）。标签源码 CI（[runs/46880959487](https://github.com/gongfpp/dsh-novel-fish/actions/runs/46880959487)）`verify` 与 `host-contracts` 两项作业通过。
- [GitHub Release v1.2.2](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.2.2) 已于 `2026-12-02T12:27:43Z` 正式公开，非草稿/预发布；标签 `v1.2.2`（附注标签）固定源码提交 `2322776bab5a43c79a390c30666ca9e4213d7d96`。
- 安装包 `gongfpp-dsh-novel-fish-1.2.2.tgz`：824666 字节，SHA-256 `376f3b57d85de8010a08de7c514973613282243bbc4e0ff36fde28170e5a4335`，18 个文件；源码 ZIP `dsh-novel-fish-source-1.2.2.zip`：4386160 字节，SHA-256 `a7e486d9eaccd79b725eafa325b1c5e92699df727f3f8a58c365dbd37abdf9e0`；`SHA256SUMS.txt` 197 字节，SHA-256 `9aef6184d556a487b3bffd45034abf9e7a50c940460ba46c8562405413f2ba5d`。三个附件匿名下载均 HTTP 200、逐字节匹配。
- 自建索引追加 1.2.2：`publishTimestamp` 1796214463 来自实际 Release 时间，`source.commit` 固定为 `2322776bab5a43c79a390c30666ca9e4213d7d96`，`engines.dsh` 与包内声明一致；历史条目不改写。
- **npm 1.2.2 已公开发布**：发布的是 GitHub 的同一个冻结 tarball，registry 时间 `2026-12-02T12:29:43.887Z`，`latest` 已指向 1.2.2；匿名下载 824666 字节、SHA-256 与 GitHub 附件完全一致；`shasum`（SHA-1）`c3335852f6036dff7df0acc57d0c9084674190f9`、`integrity` `sha512-umc7cx7DKLf65x8Z4oNxTC2SP4M6reqO2GPdzzK4FwMDuw8F4SXjdUKrLK5AKXN+aXoMUKRxRRoeaLxvmNVBuA==`、18 个文件、解包 2113870 字节。
- 在独立临时 `DSH_HOME` 的三个空 profile 中，用 npm 固定版本、README 的标签 spec、公开下载的 tarball 三条路线安装，均得到 1.2.2，浏览器 bundle SHA-256 全部等于 `2e7ff8ed…`。不改日常 profile、不发起模型请求。
- 版式实测用 Edge（Playwright）以产物样式渲染阅读框，900×700 窗口下短页 125.95px、长页 490px（=70vh）框内滚动、三次切换 top 稳定在 48px；这是样式层测量，不是桌面 app 的 DOM 读取。
- 未重拍真机截图：本版沿用 1.2.1 的四张真实截图（框结构与文案未变，仅高度策略不同），README 的图注已去掉版本号绑定；桌面 app 与临时 profile 的展开行点击在本轮无法稳定命中（`aria-expanded` 未切换），因此没有本版的方框实拍与桌面端点击验收记录。桌面版已装的是本地构建的同哈希 bundle，由用户手动刷新后自行验收。
- [结构化发布回执](<evidence/public-release-122-result.json>)。

## 1.2.1：阅读方框与纯正文样书（2026-11-24）

- 范围：把阅读区改成方框——书名、章节、进度和「下一段」都在框里，正文 14px/1.8、最高 60vh、框内滚动；展开行时原生内容保持不变，方框追加在原文下方。内置样书换成纯正文版：中文《阿Q正傳》九章为默认书，英文《百万英镑及其他新故事》按全大写篇名识别十二章；原始导出移出仓库，由 `scripts/build-samples.mjs` 可重跑生成。分段上先归一化段内硬换行再计宽、段落空行按 28 单位计价、无章节时不再兜底「正文」。交互默认「同一区域再次展开续读」，进度百分比四舍五入，书籍信息只显示书名、作者、格式和大小。导入文本支持 GB18030/GBK。内置书升级到 `bundledCatalog` v3，旧库按新内容重建分段并按比例保留进度。
- 发布前校验：`pnpm verify`（build + 全量测试）**165 项、164 通过、0 失败、1 跳过**；`lib/client.js` **1341687 字节**、SHA-256 `2346dd3cc62b3ad18b327adc3fb4f518ef99e103ae53e931f0ec49d4d4a898ca`，提交后无重建漂移。标签源码 CI（[runs/45427871831](https://github.com/gongfpp/dsh-novel-fish/actions/runs/45427871831)）`verify` 与 `host-contracts` 两项作业通过，契约宿主 `0.2.2-rc.1`。
- [GitHub Release v1.2.1](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.2.1) 已于 `2026-11-24T15:41:19Z` 正式公开，非草稿/预发布；标签 `v1.2.1`（附注标签）固定源码提交 `08b038886d3fa9ee938a9222a44a6cdd3d9eb15c`。
- 安装包 `gongfpp-dsh-novel-fish-1.2.1.tgz`：824277 字节，SHA-256 `65537e0f947cab2b300bc5ea129a63256046d8a34a63b16d63e8b81e29e78e54`，18 个文件；源码 ZIP `dsh-novel-fish-source-1.2.1.zip`：4381563 字节，SHA-256 `37d97ff7af332910c2f8ccb42e7f543a52abcfd8df60355068cca745eb4330b9`；`SHA256SUMS.txt` 197 字节，SHA-256 `eaf88cb9653cab09c6648185626368ad9d7ad86f5036fa21f3504009f71646fd`。三个附件匿名下载均 HTTP 200、逐字节匹配。
- 自建索引追加 1.2.1：`publishTimestamp` 1795534879 来自实际 Release 时间，`source.commit` 固定为 `08b038886d3fa9ee938a9222a44a6cdd3d9eb15c`，`engines.dsh` 与包内声明一致；历史条目不改写。
- **npm 1.2.1 已公开发布**：发布的是 GitHub 的同一个冻结 tarball，registry 时间 `2026-11-24T15:44:38.847Z`，`latest` 已指向 1.2.1。匿名下载 824277 字节、SHA-256 与 GitHub 附件完全一致；`shasum`（SHA-1）`3e3f296d0d35791107e2efe90e3c89167c0be012`、`integrity` `sha512-T/b1ce79zu9pRpqhpy8/+juHfTkiKryJxOIQVwi0VlyZqqWLv03rA5HK5TBHeP62aAizwTYcPtqT953nycrWDQ==`、18 个文件、解包 2112340 字节。
- 在独立临时 `DSH_HOME` 的四个空 profile 中，用 npm 固定版本、README 的标签 spec、公开下载的 tarball、固定提交 SHA 四条路线安装，均得到 1.2.1，浏览器 bundle 字节与 SHA-256 全部等于 `2346dd3c…`。不改日常 profile、不启动服务器、不发起模型请求。
- 本版在真实 GUI 的验收用全新 profile：安装本包后空书库首开即中文默认书，连读三页进度 1→2→3，设置页显示 `已读 3 / 72 段 · 4%`；截图与运行记录见 [结构化回执](<evidence/release-121-screenshots.json>) 和 [发布结果](<evidence/public-release-121-result.json>)。
- 市场侧：仓库 `screenshots.json` 改为这四张真机截图，市场索引重建后卡片改用新图；旧版设置页截图已从仓库移除。

## 1.2.0：多页一致性、进度调整、JSON 备份与阅读开销收敛（2026-11-20）

- 范围：修复同站点多页面用旧快照覆盖进度、设置和删除结果（IndexedDB 事务 + revision 比较，BroadcastChannel 与页面激活同步）；新增「调整进度」；新增 JSON 备份导出与合并恢复（上限 64 MiB，恢复前校验，精确重复内容复用并保留进度）；导入后提供切到新书的按钮；修复 EPUB nav/NCX 位于子目录时的章节名相对路径。同一版本还收敛了审计发现的阅读开销与边界问题：阅读区域定位按节点缓存、停用后不再逐帧扫描；标题停顿 300ms 或失焦后提交一次；翻页直接采用事务返回的书籍记录；章节标签改为小字号次级色；TXT/MD 导入上限 8 MiB 且超大章节分块；首次读库失败后写入前重试一次；恢复备份只合并书籍，不覆盖本机设置。
- 发布前校验：`node scripts/build.mjs` 重建后 `lib/client.js` 与工作树一致（**1412133 字节**、SHA-256 `2bccc6cc3108e497c6a66549b8b06a466d610ce3175300675951e305637865b5`），`node --test test/*.test.js` 为 **183 项、182 通过、0 失败、1 跳过**。标签源码 CI（[runs/44758056811](https://github.com/gongfpp/dsh-novel-fish/actions/runs/44758056811)）`verify` 与 `host-contracts` 两项作业通过，契约宿主 `0.2.2-rc.1`。
- [GitHub Release v1.2.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.2.0) 已于 `2026-11-20T14:56:35Z` 正式公开，非草稿/预发布；标签 `v1.2.0`（附注标签对象 `9ec44d15c669a70b9c63273e36e6b3f37f513afc`）固定源码提交 `b871fb46011e2fc81079abaee033ef2d1b6ec9c9`。
- 安装包 `gongfpp-dsh-novel-fish-1.2.0.tgz`：881545 字节，SHA-256 `79ba046141f18b4dd46f8cc9a08ace906e22522305f1fdf797596dec72f4c4b7`，20 个文件；源码 ZIP `dsh-novel-fish-source-1.2.0.zip`：4285406 字节，SHA-256 `59d7f4fe4b4065dd9e0b23cdfc596cf48a4889df9071b03576fa1d84bf89159b`；`SHA256SUMS.txt` 199 字节。三个附件匿名下载均 HTTP 200，逐字节匹配。
- 自建索引追加 1.2.0：`publishTimestamp` 1795186595 来自实际 Release 时间，`source.commit` 固定为 `b871fb46011e2fc81079abaee033ef2d1b6ec9c9`，`engines.dsh` 与包内声明一致（`>=0.2.1-rc.2 <0.3.0-0`）；历史条目不改写。
- **npm 1.2.0 已公开发布**：发布的是 GitHub 的同一个冻结 tarball，registry 时间 `2026-11-20T15:01:49Z`，`latest` 已指向 1.2.0。匿名下载 881545 字节、SHA-256 与 GitHub 附件完全一致；`shasum`（SHA-1）`4a2a98ace4e88f977b3b84abc66ed83f73d6b70b`、`integrity` `sha512-aNLufvqNbOmdQzMvnae8NKGmtTb9kCpsfl0VG6JLylhcc7AA+wk8V15FbVfmGoFojThOIfAFhy6aw3/1WetB3g==` 均实算核对。
- 在独立临时 `DSH_HOME` 的四个空 profile 中，用 npm 固定版本、README 的标签 spec、公开下载的 tarball、市场使用的完整 SHA 四条路线安装，均得到 1.2.0，浏览器 bundle SHA-256 全部等于 `2bccc6cc…`。不改日常 profile、不启动服务器或发起模型请求，不冒充市场卡片 GUI 验收。
- 安装包在本节发布事实与新索引写入前打包，因此包内 `docs/**` 与 `index.json` 是标签提交的内容（索引仍到 1.1.0），这是有意避免伪造尚未发生的时间和自引用提交；实际对应关系以 SHA-256 为准。1.2.0 的审计修复在真实 GUI 上验证时使用开发版 bundle 临时替换日常 profile 的安装包，验证后已按 SHA-256 还原，测试消耗的阅读进度也重置为 0。
- [结构化发布回执](<evidence/public-release-120-result.json>)。

## 1.1.0：两本离线样书与阅读分段（2026-11-07）

- 当前内置英文 TXT《百万英镑及其他新故事》（1893 年完整合集，820 段）与中文 MD《阿Q正传》（完整九章繁体原作，新导入 100 段），共 **462708 字节**。英文下载不改字节；AQ 只在官方完整 TXT 前增加一个 Markdown 标题，原 68156 字节正文、声明与贡献者均可逐字节恢复，不冒称原站原生 MD。固定哈希见[电子书测试](<ebook-tests.md>)。
- 山海经样书及其源图/制作材料移出当前发布内容，保留通用 EPUB 导入能力（只提取文字，不显示图片）。未选候选与本地测试 EPUB/Alice 文件不入包。
- 两本内置书直接加入原有选书 Menu，不增加导入入口；离线初始化仅一次，已有选书、设置、进度不变，完全相同的已导入样书逐段核验后复用。内置书与自导书统一删除，刷新不恢复。主界面移除说明块，以进度条呈现进度；书籍信息放在原菜单的「书籍信息」弹窗，空库仍可打开。
- 目录升级仅移除明确归属插件的旧山海经默认书；匹配原内容的 tagged AQ 默认书从 TXT 标为 MD，保留 ID、标题、原 98 段和阅读位置。未标记的用户书不修改，不恢复已删除的默认书；升级失败回滚、并发及选书回退有回归覆盖。
- 新导入按中英文显示宽度、句段边界、换行量和章尾平衡分段；仅小说正文增加 `min(40vh, 20.8em)` 高度上限与可键盘操作的内部滚动，不裁正文、不限制宿主原始思考、不重置已有分段/进度。
- 样书与合成 EPUB 定向测试 **16/16 通过**，本地扩展语料 **7/7 符合支持范围**。带真实 `HOST_ROOT` 的最终 `pnpm verify` 重建后 **165/165 通过、0 跳过**。独立离线浏览器 **4 场景通过**，验证实际文件输入、旧 tagged 迁移、统一菜单、删除/取消、空库刷新、PG 片段声明及直接下载、IndexedDB/进度与窄宽布局；87 个虚拟请求、0 额外/外部请求。最终编译产物 **1382671 字节**、SHA-256 `6ffb7a11400540faccee721e1faa6e447d98f67ffecb02bd8a2a999aef7a952e`。[完整边界与命令](<ebook-tests.md>)。
- README 已改为[1567 × 856 真实窗口 GIF](<evidence/reading-two-expansions-110.gif>)：保留 DeepSeek 框架，展开两条不同的思考并接续两段正文，再收起。经用户授权操作现有项目会话，没有发送模型消息；由真实操作前后帧顺序合成、压缩等待，不是连续桌面录像。浏览器外框/底部统计裁去，侧栏私密会话/账户遮挡；未改写正文。实拍沿用已有 AQ TXT，不冒称新版 MD 导入；[证据记录](<evidence/reading-two-expansions-110.json>)记载帧哈希和边界。历史三书截图只保留作历史材料。
- [GitHub Release v1.1.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.1.0) 已于 `2026-11-06T21:26:03Z` 正式公开，非草稿/预发布；标签源码固定为 `698639ae76db57c4b0bce5b4ab1cab9fc8ee0d4e`。[源码 CI](https://github.com/gongfpp/dsh-novel-fish/actions/runs/42296100146) 两项作业通过。自建索引追加 1.1.0，时间戳 `1794000363` 来自实际 Release 时间；旧条目与来源提交不改写。
- 安装包 `gongfpp-dsh-novel-fish-1.1.0.tgz`：4172803 字节，SHA-256 `a36e3afa5b05b7c5c205462fed13a5d1e3501c01ba8a0840d3857c9b2a1a3c35`；源码 ZIP：4229566 字节，SHA-256 `f89f2e5527e130b92d92fa2489cc75e4edf7ec88cfaf88294f1aa70740631e49`。两者及校验文件均匿名下载 HTTP 200、逐字节匹配。包内 107 文件与源码 ZIP 的 111 文件均对齐标签源码，受限候选、测试语料和未遮挡捕获不入包。
- 在独立临时 `DSH_HOME` 的四个空 profile 中，用公开下载的 tarball、README 的标签 spec、市场使用的完整 SHA、npm 固定版本四条路线安装，均得到 1.1.0，编译产物 SHA-256 全部等于 `6ffb7a11…`。不改日常 profile、不启动服务器或发起模型请求，不冒充市场卡片 GUI 验收。[结构化发布回执](<evidence/public-release-110-result.json>)。
- **npm 1.1.0 已公开发布**：用户完成登录与发布二次验证后，发布 GitHub 的同一个冻结 tarball。registry 时间 `2026-11-07T05:36:41.063Z`，`latest` 已指向 1.1.0。匿名下载 HTTP 200，4172803 字节及 SHA-256 与 GitHub 附件完全一致；SHA-1 `915bcb576c80b23329764b86cb345ea9c81b59b6`，SHA-512 integrity `sha512-+Xao31FRfEGZ9YefhPXpboVD1dBhlp7t7PA2TqPEof6df/9w88HF/jDKIVpxH5sCQBytYFmpSJ80W+2F4tlEXw==` 均实算核对。空 profile 从 npm 固定版本安装得到相同 bundle；不是仅以 CLI 的后台处理提示作为上架证明。
- 安装包与源码 ZIP 在本段发布事实及新索引写入前冻结；包内索引仍到 1.0.1，这是有意避免伪造尚未发生的时间和自引用提交。后续发布回执不回填或替换已有附件，实际对应关系以哈希为准。

## 1.0.0：功能定稿与面向用户的发布（2026-11-04）

- 范围：1.0 按 0.2.0 的功能基线定稿，阅读行为（书库、区域类型多选、进度记忆、跨区域续读、同一区域续读开关、标题自定义）此后不再改动；本版只做验证覆盖、文档与发布收敛。0.2.1 的图标元信息修正继续沿用（512×512、62056 字节、显式 `icon` 字段）。
- 交互路径补验：在运行中的 `127.0.0.1:3080` 实例、独立临时浏览器 profile 上，用可信事件补验了鼠标点击、悬停、键盘 Enter、触屏点按与拖动滚动、展示模式（`transcriptView` 各档位与 `collapseTiming`）、过程分组折叠与重新展开。结论：各路径的追加、折叠与去重行为一致；过程分组折叠时附录随成员一起隐藏，重新展开后宿主会重置逐行展开状态，插件只保证同一步骤重新展开返回同一段、不重复领取。记录见 [真实页面交互验收](interaction-paths-020.md)。
- 宿主契约探针进 CI：`verify.yml` 新增 `host-contracts` 作业，安装固定版本宿主（`DSH_HOST_VERSION=0.2.2-alpha.2`）后运行 7 项探针，兼容全局嵌套与 npm 提升两种安装布局；首次运行 1 分 10 秒通过，`verify` 15 秒通过。
- 文档与素材：README 重写为面向普通用户的说明（横幅、阅读效果、设置页截图、安装步骤、常见问题、兼容与限制），新增 `docs/evidence/banner-100.png`、`reading-demo-100.png`、`settings-100.png`；截图来自演示书 `骆驼祥子·节选` 与演示会话，不含账号、额度、私人会话或本机绝对路径。
- 校验：带 `HOST_ROOT` 的 `pnpm verify` 为 110 项测试、110 通过、0 失败、0 跳过（含真实宿主集成）；不带 `HOST_ROOT` 为 110 项、109 通过、1 跳过。`build` 后 `lib/client.js` 无变化。
- [GitHub Release v1.0.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v1.0.0) 于 `2026-11-04T15:11:11Z` 公开（tag 指向源码提交 `248d3b4fd1a891d18d8fe683cf43d4c0eaf27967`，非 prerelease）。附件：安装包 `gongfpp-dsh-novel-fish-1.0.0.tgz`（SHA-256 `99161880f0863bfc5b8032c54c50a2f4fd81a40331306d3245d4045d4f7191f1`，1970426 字节）、源码 ZIP `dsh-novel-fish-source-1.0.0.zip`（SHA-256 `c7c63152f5ee5f3da66a37bfde0de236c07b86944d6be984186e583e6e98a004`，2011207 字节）、`SHA256SUMS.txt`；tgz 匿名下载 HTTP 200。
- 索引条目：`version` 1.0.0、`publishTimestamp` 1793805071、`engines.dsh` 与包内声明一致（`>=0.2.1-rc.2 <=0.2.2-alpha.2`）、`source.commit` 固定为 `248d3b4fd1a891d18d8fe683cf43d4c0eaf27967`；`docs/marketplace.md` 推荐版本同步为 1.0.0。
- **npm 已发布 1.0.0。** 首次尝试因本机无登录态返回 `ENEEDAUTH`；随后用具备 publish 权限的 granular token（Bypass 2FA，命令行内联，不写入 `~/.npmrc`）在 `2026-11-04T15:42Z` 发布，`npm whoami` 为 `gongfpp`。`npm publish` 返回 HTTP 202（后台处理），约 1 分钟后 registry 出现 1.0.0 并更新 `latest`（原为 0.1.6）。发布的是 GitHub Release 的同一个 tgz：registry 上的 `dsh-novel-fish-1.0.0.tgz` 为 1970426 字节、SHA-256 `99161880f0863bfc5b8032c54c50a2f4fd81a40331306d3245d4045d4f7191f1`，与 GitHub 附件逐字节一致；npm 侧 `shasum`（SHA-1）`1b04491b7d1803e33faa12818c4f42f9d554bcdf`、`integrity` `sha512-+Gg5xoC69qGSOFeEuMLMxvdznQAy0hFruuAHKwae+P04dEZmqp+0+iYDo1GRRAUCQ6CiEdoXPIBQ7RN/QwiwwQ==`。npm 包的 `engines` 与包内一致（`dsh: >=0.2.1-rc.2 <=0.2.2-alpha.2`、`node: >=22`）。
- 真实页面：1.0.0 安装包已替换 web profile 中原有的 0.2.1，客户端热替换后详情页显示 v1.0.0，宿主进程未重启。
- 安装包在本节记录写入前打包，包内 `docs/**` 是 `248d3b4` 工作树的内容，不含本节与索引的前几行发布事实；对应关系以 SHA-256 为准。

## 0.2.1：修正插件图标元信息（2026-11-04）

- 修复 0.2.0 插件管理页的「包元信息错误」：`assets/icon.png` 为 380984 字节（372 KiB），超过宿主 `MAX_ICON_BYTES`（256 KiB）上限；`package.json` 也没有显式 `icon` 字段，只有 `./icon` 导出。宿主读取元信息时会因超限或旧路径失效报错，插件卡片回退到默认图标。
- 0.2.1 把图标重采样为 512×512 调色板 PNG（保留透明圆角，62056 字节），并在 `package.json` 增加 `"icon": "./assets/icon.png"`；`lib/client.js` 与阅读行为、宿主范围均与 0.2.0 相同。
- `pnpm verify`：110 项测试、109 通过、0 失败、1 跳过（HOST_ROOT 缺省时跳过真实宿主集成）。`HOST_ROOT` 探针：`ok=true`、7 项检查、claims=0（宿主 DSH 0.2.2-alpha.2）。细节与宿主实现依据见 [图标元信息修正记录](icon-metadata-021.md)。
- 真实页面：在运行中的 `127.0.0.1:3080` 实例上把 0.2.0 替换为 0.2.1，插件详情页显示版本 0.2.1、图标为鲸鱼读书图，包元信息错误消失；宿主进程未重启。
- [GitHub Release v0.2.1](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.2.1) 于 `2026-11-04T08:17:32Z` 公开（tag 指向源码提交 `a88f119f2eaf7e6b9cf6b1cb1f2bc4ffd0ef9e2e`，非 prerelease）。附件：安装包 `gongfpp-dsh-novel-fish-0.2.1.tgz`（SHA-256 `bb45a9ad10a965f9d7f6dd20ffa021613f1134da9061aa190e105ab7ff34ae66`，1483460 字节）、源码 ZIP `dsh-novel-fish-source-0.2.1.zip`（SHA-256 `ef0885f94eb10f4b641abf964c74b04e9b713adb4796471d49725d148e4d1c00`）、`SHA256SUMS.txt`；附件匿名下载均 HTTP 200。
- 索引条目 `source.commit` 固定为 `a88f119f2eaf7e6b9cf6b1cb1f2bc4ffd0ef9e2e`。**npm 未发布 0.2.1**，`latest` 仍为 `0.1.6`。安装包在本节发布事实写入前打包，因此包内 `docs/**` 是修复提交的内容，不含最后几行；对应关系以 SHA-256 为准。

## 0.2.0：1.0 功能定稿（2026-11-04）

- 范围：合并 0.1.6 的兼容声明与发布记录、0.1.7 的兼容候选和 0.1.8 的阅读行为，作为 1.0 的功能基线；此后只做数据安全、验证覆盖和发布流程收敛，不再改阅读功能。0.1.7 与 0.1.8 均未单独发布，随本版一起发布。
- 兼容声明从 0.1.6 的 `>=0.2.1-rc.2 <0.3.0-0` 收紧为 `>=0.2.1-rc.2 <=0.2.2-alpha.2`：区间是准入策略，不是验收结论；真实页面验收只在 alpha.2 完成，rc.3–rc.5 为宿主契约探针结果。收紧后未知 alpha 版本失败关闭，不静默降级。
- 新增设置「同一区域再次展开续读」（默认关闭，关闭时行为与 0.1.6 相同）；聊天 DOM 观察合并到一帧；宿主契约探针增至 7 项（标题 shimmer 层、DisclosureRow、会话身份、turn-process 折叠锚点）。
- `pnpm verify`：110 项测试、109 通过、0 失败、1 跳过（HOST_ROOT 缺省时跳过真实宿主集成）。`HOST_ROOT` 探针：ok=true、7 项通过、claims=0（宿主 DSH 0.2.2-alpha.2）。
- 真实页面验收：在运行中的 127.0.0.1:3080 实例上，用独立临时浏览器 profile 先以 0.1.7 得到第 1 段基线，再安装 0.2.0 候选包；页面未刷新即完成客户端热更新（timeOrigin、会话与展开状态不变），插件详情页版本更新，服务 PID 97856 未重启。续读开关默认关闭，开启后同一区域依次得到第 2、3、4 段；关闭后重复展开保持第 4 段；另一区域读到第 5 段；进度保留。证据见 [0.2.0 验收证据](evidence/continuous-reading-020-result.json)。
- 尚未验证：真实聊天中的键盘、悬停、触屏展开路径，展示模式切换与 turn-process 折叠 reset，虚拟化重挂载，以及用户已打开的浏览器标签页。

- [GitHub Release v0.2.0](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.2.0) 于 `2026-11-04T02:33:32Z` 公开（tag 指向源码提交 `e4fd3675bc6629cd7da141d036389d41270be9d2`，非 prerelease）。附件：安装包 `gongfpp-dsh-novel-fish-0.2.0.tgz`（SHA-256 `739073aa3810066ba68a71083d0e8001c58c62469160fe7979774147939752b6`，1802222 字节）、源码 ZIP `dsh-novel-fish-source-0.2.0.zip`（SHA-256 `c857e1b6ae802cc5ddfec1f34bb35bf0792cd77db673843d589779cc8b03a405`）、`SHA256SUMS.txt`；三个附件匿名下载均 HTTP 200。
- 索引条目 `source.commit` 固定为 `e4fd3675bc6629cd7da141d036389d41270be9d2`；0.2.0 条目的 `engines.dsh` 与包内声明一致（`>=0.2.1-rc.2 <=0.2.2-alpha.2`），已发布的历史条目保留各自当时的声明，不追溯改写。
- **npm 未发布 0.2.0。** 本机没有 npm 登录态；账号 2FA 下发布需要上一版记录的 90 天 Bypass 2FA granular token。npm `latest` 仍为 `0.1.6`。补发时需在源码提交 `e4fd367` 上 `npm publish`，再同步更新 `index.json` 的 `publishTimestamp` 与本节记录。
- 安装包在本节记录写入前打包，因此包内 `docs/**` 是 `e4fd367` 工作树的内容，不含最后几行发布事实；安装包与 registry/附件对应关系以 SHA-256 为准。

## 0.1.6 宿主兼容区间与 npm 同步（2026-11-03）

- 改动只有兼容声明：`engines.dsh` 从精确 `0.2.1-rc.2` 改为区间 `>=0.2.1-rc.2 <0.3.0-0`，使 rc.3 及之后的 0.2.x 宿主能通过 preflight。阅读行为、书库、进度和浏览器 bundle 未变。
- npm 上此前只有 `0.1.4`（`0.1.5` 当时没有 npm 登录态，只走了 GitHub Release）。本次直接发 `0.1.6`，一次包含 0.1.5 的原生设置和本版兼容区间；没有单独补发 `0.1.5`，因为商店按 `latest` 取包，补一个只差兼容声明的中间版本只会让用户装到旧行为。`npm view` 现有版本为 `0.0.0-stage`、`0.1.4`、`0.1.6`。
- **区间是准入策略，不是验收结论。** 真实宿主上完整跑过的仍只有 DSH Web `0.2.1-rc.2`；`0.2.1-rc.3` 及之后的 GUI 行为未实测，不以后续版本的真实表现为默认成立。
- `pnpm verify`：`pnpm run build` 重建后 `lib/client.js` 与 HEAD 逐字一致（先用 npm 装依赖时出现过 `node_modules/.pnpm/...` 路径差异，已回滚并改用 pnpm 重装后重建，确认可复现），`pnpm test` **100/100** 通过。
- 发布契约测试同步更新：清单断言改为新区间；索引契约从「每个历史条目都必须等于当前清单」改为「最新条目必须等于清单，历史条目保留各自声明」，否则 0.1.0/0.1.4 的精确声明会被追溯篡改。
- npm 已发布 [@gongfpp/dsh-novel-fish@0.1.6](https://www.npmjs.com/package/@gongfpp/dsh-novel-fish)，registry 时间 `2026-11-03T07:29:09.855Z`，`dist-tags.latest` 指向 `0.1.6`，75 个文件。
  - shasum（SHA-1）`2365afae37252ecc84e1ec6aa67b41765021eede`
  - integrity `sha512-VUqcMZEar18bEvsHe48/CC+Hv2FERo8nXdQn0J7PBzMe87x+OkQ4tKaCa8sALwvVrOheX/+0uHa0wgdYIz4DBA==`
  - 本地 `npm pack @gongfpp/dsh-novel-fish@0.1.6` 取得的 tarball 与 registry shasum 一致，作为本次 Release 附件；该文件 SHA-256 为 `07e045ae43695cb82014cd25c00261ca52b361a321f311bfcff8a3ec1aa08d7e`（早前一次 npm 装依赖产出的本地包 SHA-256 为 `9ca23410…`，已废弃，不要用）。
- 账号启用了 2FA，`npm publish` 首次返回 `EOTP`；改用带 `Bypass 2FA` 的 granular access token（权限 `Read and write (publish and stage)`、仅限本包、90 天）完成发布，未关闭账号 2FA。
- [GitHub Release v0.1.6](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.1.6) 于 `2026-11-03T07:34:50Z` 公开（tag 指向 `16f7c31`，非 prerelease）。附件：安装包、源码 ZIP（`git archive` 取自标签，91 项、无不安全路径）、`SHA256SUMS`。三个附件匿名下载均 HTTP 200，下载后 `sha256sum -c SHA256SUMS` 两项 OK。
- 索引条目 `source.commit` 固定为 `16f7c31e7747395af4dbc527f2717b759833b098`（源码提交）。**注意：`index.json` 和 `docs/**` 都在 `package.json` 的发布文件列表里**，所以已发布 tarball 内的 `index.json` 只到 `0.1.5`、`docs/release.md` 也没有本节。追加记录本身会改变包内容，因此不在本版内回填——tarball 与 registry 的对应关系以 shasum 为准，仓库主干另行补记。
- `index.json` 的 `versions` 是「公开发布目录」，来源可以是 npm 也可以是 GitHub Release，**不等价于 npm 上存在该版本**：`0.1.0`、`0.1.5` 都从未出现在 npm。因此不能用它去校验 npm 安装能力。

## 0.1.5 原生设置（2026-10-29）

- 设置统一使用宿主 Button、Switch、Input、Menu 和 Modal；移至本插件详情页，去掉浏览器默认文件按钮和重复外框，不改书库、进度或阅读逻辑。
- `pnpm verify` 全量 **100/100** 通过（0 失败／跳过，1910.950958 ms），重建浏览器 bundle 和 10 项依赖许可；`git diff --check` 通过。
- 真实 DSH 验证原生菜单、全选、自定义输入框和系统文件选择器。新控件的文件导入／切书／删除 GUI 全流程及真实聊天 A/B/C 没有重新完成，不能以组件测试代替；[详细验收与实拍](native-settings-update.md)。
- [源码 PR #1](https://github.com/gongfpp/dsh-novel-fish/pull/1) 已合并，源码与标签 `v0.1.5` 固定为 `61a0e62d7caa06f3101b450277f3ef530e1561f8`；[PR CI](https://github.com/gongfpp/dsh-novel-fish/actions/runs/40887341400) 和[主分支 CI](https://github.com/gongfpp/dsh-novel-fish/actions/runs/40887491392) 均成功，功能分支已删除。
- [GitHub Release](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.1.5) 于 `2026-10-29T14:06:33Z` 公开，包含安装包、源码 ZIP 和校验文件。三个附件匿名下载均 HTTP 200，包与源码 SHA-256 一致。
- 安装包 `gongfpp-dsh-novel-fish-0.1.5.tgz`：`a6b52477815f6c1e5d5aa453cbf6366eda3438aa69d6001aea97701ab53e2392`；源码 ZIP：`3819e37020c4fa0cbe02e01512b1a007efc86939000764056281c9f9fa6f0deb`。归档分别为 74／90 项，无不安全路径，浏览器 bundle 与标签逐字一致。
- 全新临时 `DSH_HOME` 的三个空 profile 中，README 标签、匿名下载的安装包、完整固定 SHA 三条路线均通过真实 DSH CLI 安装并列出 `0.1.5`，三个 bundle 哈希一致；未改日常 profile，不触发模型请求。[结构化回执](evidence/public-release-015-result.json)。
- 按授权以 `launchctl kickstart -k gui/501/com.user.dsh-web` 重启原服务：PID 从 `72959` 变为 `71224`，仍监听 `127.0.0.1:3080`。匿名根请求返回预期的认证 `401`；通过 Cua 的官方启动链接进入真实详情页，再次看到 `0.1.5` 和原生设置，日常 profile 仍链接本项目。未新开替代服务，也未读取或改写私人书库。
- npm 当前仍是 **0.1.4**。本机缺少 npm 发布登录态；本轮通过 GitHub 固定版本分发，不宣称已发布 npm 0.1.5。[各市场更新与待审状态](community-markets.md#015-更新) 分别记录，不把提交申请当成审核通过。


## npm 市场映射复核（2026-10-28）

- Awesome 官网 format-1 索引及 `dsh-plugin-catalog@2026.1028.11655` 已有准确的 npm `0.1.4`；安装版 DSH `0.2.1-rc.2` 官方解析器接受整个索引并生成固定 npm spec。无版本 jsDelivr 地址仍命中旧 `2026.1027.11136`，不是 npm 尚未发布或缺少清单。可用地址见 [社区市场记录](community-markets.md)。
- 重新校验官方 npm tarball 的 SHA-512 integrity、SHA-1、SHA-256、66 个归档文件及浏览器 bundle 一致性；再次在全新临时 `DSH_HOME` 安装并列出 `0.1.4` 成功。未改日常 profile、没有模型请求，不代替新版 GUI 阅读或安装实拍。
- 在原 Workshop PR #60 新条目中仅补一行 scoped npm 包名，保留全部其他元数据和精确 rc.2 声明，上游 gate、9 项测试和远端读回通过。PR 仍待审。其他严格 schema 的目录由自动采集映射，不添加非法字段、不重复投稿、不重新发布相同版本。
- [本次结构化证据](evidence/npm-market-014-result.json)与原 10 月 26 日投稿快照分别保留。

## npm 官方仓库上架（2026-10-27）

- [@gongfpp/dsh-novel-fish@0.1.4](https://www.npmjs.com/package/@gongfpp/dsh-novel-fish) 已正式公开发布，registry 时间为 `2026-10-27T04:44:37.774Z`，dist-tag `latest` 指向 `0.1.4`，不再需要开发者 npm 登录即可下载。
- 官方仓库 tarball 的 SHA-1 为 `31cdf3ab76fc2bcb3ce4be9e3feab7018e5752de`，SHA-256 为 `f0ccc58e7059525cdb8e2be087eb3f3e3537bebf14a4ea9297ca120c1171a8eb`；与本地准备的 1,140,705 字节、66 文件安装包逐字一致。
- 完成不带登录凭据的独立 `npm install @gongfpp/dsh-novel-fish@0.1.4 --ignore-scripts` 测试：版本、宿主补丁 `cordis.patch.yml`、构建完成的 `lib/client.js` 均存在。另在全新临时 `DSH_HOME` 使用 **DSH 0.2.1-rc.2** 的真实 `dsh plugin --profile web add @gongfpp/dsh-novel-fish@0.1.4` 安装并执行 `dsh plugin --profile web list --depth 0`：均成功，日常 profile 未变动，临时目录已清理。
- 本次未更改插件业务代码和浏览器 bundle，仍只保证 DSH Web `0.2.1-rc.2` 兼容，未追加最新版本的真实 GUI 验收。
- 各社区索引的自动识别有同步延迟；npm 上架与某个第三方市场索引已经刷新，是两个不同的状态。可安装的公共市场和待刷新索引详见 [社区市场状态](community-markets.md)。

---

## 0.1.4（2026-10-26）

- 当日通过 GitHub Release 首次发布 [0.1.4](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.1.4) 并保留 0.1.0 供回退；随后于 2026-10-27 补发 npm，见上方记录。
- 将本地 0.1.1–0.1.4 的设置简化、类型追加、原生控件修正和七项审计修复一并公开。功能代码以 `1bd5659` 为基线，发布准备不改阅读逻辑。
- 发布前重新执行 `pnpm verify`：93 项自动测试（原有 92 项加市场契约），并核对重新构建的浏览器产物和许可声明不漂移。
- 索引继续使用 `format: 1` 和完整提交 SHA；只声明精确适配 DSH Web `0.2.1-rc.2`。当前官方指南仍是用户添加索引源，不是官方集中审核商店。
- 重新检查相对已公开 `ac5a687` 的四个功能提交、变更 blob、六张新增截图和第三方许可。已检查范围未发现阻止公开的凭据或私人信息；截图中的通用项目会话片段是真实验收，不冒充合成夹具。新增 `crc-32@1.2.2` 的 Apache-2.0 许可已完整随包附带。
- **新版真实 GUI 全流程仍未复验**，发布不能补足 Cua 访问/绑定限制；详情及手工补验见 [0.1.4 功能验证](multi-region-update.md)。无本轮新版实拍截图，不沿用旧截图作为新版证明。

### 分发实测

- 源码标签 `v0.1.4` 指向 `7c25fa93c7c253a8b1925cc1ddff35a47064c633`；市场提交为 `6840c6380907af4fb33304e32e263560c1f1ebcf`。保留此前本地候选产物，正式发布资产另存到 `dist/release-0.1.4/`。
- [市场提交 CI](https://github.com/gongfpp/dsh-novel-fish/actions/runs/40333436191) 成功。通过匿名 HTTP 请求重新下载安装包、源码 ZIP 和校验文件，三者均返回 200 且逐字等于待发布文件；包内 63 个文件和源码 ZIP 的 66 个文件对齐标签源码（仅包内 JSON 格式化按语义比对）。
- 在全新隔离 DSH_HOME 中分别通过 README 标签、市场生成的固定提交安装 spec、公开 Release tarball 安装；三种方式均成功得到 `0.1.4`。宿主入口导出、客户端 loader 注册和安装后浏览器 bundle 哈希均核对一致，没有更改日常 profile。这里没有启动 GUI 或模型，也不声称代替真实阅读验收。
- 官方宿主索引解析器读取远端 URL 后推荐 `0.1.4`，图标 HTTP 200；没有声称本轮已实拍新版市场卡片。

| Release 文件 | SHA256 |
| --- | --- |
| `gongfpp-dsh-novel-fish-0.1.4.tgz` | `a221eb37bfb6d4f94feba58b7bdb01cd153ead3b1f894d7fd9e14ac655eea7dd` |
| `dsh-novel-fish-source-0.1.4.zip` | `0a163eaa8a654ba8d87fa34ea10690679934eca78fd32cc5bb0b2fcd5bec2b1c` |

机器可核对的完整结果见 [0.1.4 分发记录](evidence/public-release-014-result.json)。

## 0.1.0 历史发布身份

- 仓库：<https://github.com/gongfpp/dsh-novel-fish>，独立的新 public 仓库；旧 `gongfpp/dsh-touch-fish-novel` 保持只读。
- 包名：`@gongfpp/dsh-novel-fish`，版本 `0.1.0`；通过 GitHub/Release 分发，不宣称已经发布到 npm。
- 宿主：精确适配 DSH Web `0.2.1-rc.2`。不因公开发布扩大兼容范围。
- 源码包含浏览器构建产物、测试、原生聊天截图与第三方许可；Release 提供可安装 tarball 和 SHA-256。

## 0.1.0 历史证据范围

原有真实聊天 A/B/C、格式、长篇和停用截图保留在 [验收记录](acceptance.md)。这些验证发生在本地包名时期；公开发布只更改包身份、文档、许可生成和分发接入，不引入阅读功能。

公开版本已重新运行 `pnpm install --frozen-lockfile --ignore-scripts`、`pnpm verify` 和 `pnpm pack --pack-destination dist`：37 项测试全部通过，第三方声明包含 9 个打包依赖。开发配置显式拒绝三个不需要的依赖构建脚本，安装不要求批准执行它们。

### 已完成的公开验证

- [v0.1.0 Release](https://github.com/gongfpp/dsh-novel-fish/releases/tag/v0.1.0) 不是草稿，包含可安装包、固定标签源码 ZIP 和 `SHA256SUMS.txt`。
- 使用不带 GitHub 凭据的普通 HTTPS 请求下载两个产物及校验文件，均为 HTTP 200，两个产物的 SHA-256 与本地完全一致。
- 在独立临时 `DSH_HOME` 的三个空 profile 中，分别实际执行 GitHub 标签安装、市场生成的完整 SHA 安装、公开下载 tarball 安装，均成功，未更动日常 `web` profile 的阅读插件状态。
- 安装后的 `--dump-config` 确认 Host patch 被组合；执行安装后客户端产物，确认注册 `@gongfpp/dsh-novel-fish`，导出工厂和 Host `apply` 完整。
- 匿名读取公开索引与图标均为 HTTP 200；用**安装版 DSH 0.2.1-rc.2 的官方解析器**校验 `format: 1`、精确宿主要求和完整 SHA，所得安装 spec 与上面实际安装一致。
- 在本机现有真实 DSH Web 的「发现」页通过 UI 添加了公开索引；卡片显示“小说摸鱼 / 0.1.0 / gongfpp”，安装按钮可用，浏览器无错误。只增加索引源，没有点击日常 profile 的安装按钮，也没有切换阅读插件或书籍。
- GitHub Actions 的[标签源提交构建](https://github.com/gongfpp/dsh-novel-fish/actions/runs/39770634304)与[索引发布构建](https://github.com/gongfpp/dsh-novel-fish/actions/runs/39770816229)均成功；校验重新构建的浏览器产物、许可声明与提交一致。

源码锁定提交：`cf9c931866b1d557ce9e63497c4aaa2ddc9f3bbe`。摘要见 [公开发布验证结果](evidence/public-release-result.json)。本次不宣称把改名后的包在真实聊天中重新执行了全部 A/B/C；原始交互证据与未覆盖环境依然以原验收记录为准。

## 0.1.0 历史公开检查

检查当前跟踪文件与全部可达 Git 历史（最初仅一个实现提交），以及六张真实截图和运行摘要。未发现凭据、私人会话正文、账号标识或截图隐藏元数据。文档中的个人安装绝对路径已泛化；原始历史中的本地路径不是密钥，未重写既有历史。

原图仅含原创验收文本、两道心算及 DSH 原生界面。许可证覆盖 MIT 项目及构建中嵌套的第三方代码：额外收集 JSZip 预打包的 pako、lie、immediate、setimmediate 原许可和 pako 的 zlib 移植声明，避免仅依赖 esbuild 模块图漏收。

以上是已检查范围内的结论，不是“绝对无风险”的承诺。插件没有云同步或跨标签协调；其他未验证环境仍以原验收限制为准。
