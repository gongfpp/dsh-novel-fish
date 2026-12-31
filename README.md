# 小说摸鱼

<img src="assets/icon.png" width="80" height="80" alt="小说摸鱼图标" />

在 DSH 真实对话的思考、工具区域里读本地小说。展开行时，AI 的原始内容保持不变，下方出现一个方框：书名、章节、进度和一段正文都在框里。

不写会话、不发给模型、不占上下文——等 AI 思考的空档，翻一页书。

<p>
  <a href="https://linux.do" title="LINUX DO 社区"><img src="https://img.shields.io/badge/LINUX-DO-FFB003.svg?logo=data:image/svg%2bxml;base64,DQo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPjxwYXRoIGQ9Ik00Ni44Mi0uMDU1aDYuMjVxMjMuOTY5IDIuMDYyIDM4IDIxLjQyNmM1LjI1OCA3LjY3NiA4LjIxNSAxNi4xNTYgOC44NzUgMjUuNDV2Ni4yNXEtMi4wNjQgMjMuOTY4LTIxLjQzIDM4LTExLjUxMiA3Ljg4NS0yNS40NDUgOC44NzRoLTYuMjVxLTIzLjk3LTIuMDY0LTM4LjAwNC0yMS40M1EuOTcxIDY3LjA1Ni0uMDU0IDUzLjE4di02LjQ3M0MxLjM2MiAzMC43ODEgOC41MDMgMTguMTQ4IDIxLjM3IDguODE3IDI5LjA0NyAzLjU2MiAzNy41MjcuNjA0IDQ2LjgyMS0uMDU2IiBzdHlsZT0ic3Ryb2tlOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7ZmlsbDojZWNlY2VjO2ZpbGwtb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjI2NiAyLjk1N3EyMi41My0uNjUgMzcuNzc3IDE1LjczOGE0OS43IDQ5LjcgMCAwIDEgNi44NjcgMTAuMTU3cS00MS45NjQuMjIyLTgzLjkzIDAgOS43NS0xOC42MTYgMzAuMDI0LTI0LjM4N2E2MSA2MSAwIDAgMSA5LjI2Mi0xLjUwOCIgc3R5bGU9InN0cm9rZTpub25lO2ZpbGwtcnVsZTpldmVub2RkO2ZpbGw6IzE5MTkxOTtmaWxsLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik03Ljk4IDcwLjkyNmMyNy45NzctLjAzNSA1NS45NTQgMCA4My45My4xMTNRODMuNDI2IDg3LjQ3MyA2Ni4xMyA5NC4wODZxLTE4LjgxIDYuNTQ0LTM2LjgzMi0xLjg5OC0xNC4yMDMtNy4wOS0yMS4zMTctMjEuMjYyIiBzdHlsZT0ic3Ryb2tlOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7ZmlsbDojZjlhZjAwO2ZpbGwtb3BhY2l0eToxIi8+PC9zdmc+" alt="LINUX DO 社区" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/gongfpp/dsh-novel-fish?label=License" alt="License" /></a>
  <a href="https://github.com/gongfpp/dsh-novel-fish/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/dsh-novel-fish?label=Release" alt="Latest release" /></a>
  <a href="https://github.com/gongfpp/dsh-novel-fish/actions/workflows/verify.yml"><img src="https://github.com/gongfpp/dsh-novel-fish/actions/workflows/verify.yml/badge.svg" alt="Verify workflow status" /></a>
</p>

**当前版本 1.4.1** · DSH Web 插件 · 数据只存本地

1.4.1 适配 DSH 0.4（声明范围扩展到 0.4.x，功能和 1.4.0 相同），详见 [更新记录](CHANGELOG.md#141--2026-12-31)。1.4.0 新增可选的鼠标滚轮翻页与「调整进度」按章节跳转，并包含 1.3.0 之后的导入与书库恢复修复。1.3.0 起支持 DSH 0.3，1.4.1 起支持 DSH 0.4。升级后请刷新同站点的所有旧页面。

## 效果

![真实 DSH 阅读区：思考原文下方的阅读方框，按章节跳到第三章，框内是书名、章节、第 13 / 72 段与正文](docs/evidence/reading-box-chapters.png)

上图为隔离 profile 里的真实阅读区，用的是仓库自带的公开样书和合成的示例会话。下图为同一环境的设置区。

![真实 DSH 设置区：书库已读 12 / 72 段，聊天内阅读里「鼠标滚轮翻页」已开启](docs/evidence/settings-wheel-paging.png)

在阅读框里用滚轮翻到[第 14 段](docs/evidence/reading-box-wheel.png)、在「调整进度」里[按章节跳到第三章](docs/evidence/chapters-jump.png)的实拍也一并保留。安装版本、窗口尺寸、操作步骤与 bundle 哈希见 [截图记录](docs/evidence/release-140-screenshots.json)；这四张图展示 1.4.0 的滚轮翻页与按章节跳转。1.2.1 的旧图在[发布截图记录](docs/evidence/release-121-screenshots.json)。

## 它能做什么

- 支持 **EPUB / TXT / MD**，导入后自动分段，记住当前读到第几段；单个 TXT / MD 上限 8 MiB
- 按中英文显示宽度、句段边界和换行量分段；正文在方框里滚动，原始思考与工具输出不受影响。自己导入的书不重分段、不重置进度；内置书升级时按新内容重建分段，进度按比例保留
- 阅读区域可以选：思考、工具调用、打开文件、运行命令、文件搜索，可全选也可只挑一类
- 默认同一区域收起再展开就接着读下一段；也可以关掉续读，让每个区域固定显示第一次读到的那段
- 可选的「鼠标滚轮翻页」默认关闭（1.4.0）。开启后指针在阅读框内向下滚，正文先正常滚到底，继续滚才翻到下一段；向上滚到段首回到上一段。触控板一次惯性小增量只翻一页，鼠标刻度在锁定窗口内也只翻一页；首尾、关闭开关或在框外滚动时不拦截页面
- 「调整进度」可以按章节跳到章首（1.4.0），选章只回填段落号，点「更新进度」才生效；没有章节信息的书仍可手填段落号
- 标题可自定义：主标题、补充文字都支持预设和自填；输入停顿或失焦后才保存一次
- 书库、进度、设置都只存在你自己的浏览器里
- v1.2.3：方框里新增「上一段」，点一下退回上一页，第一页时置灰
- v1.2.2：阅读框跟着正文高度走，短页不留白、长页在框内滚动；点「下一段」新页从第一行开始，框和下方内容都不移动
- v1.2.1：方框右上角「下一段」直接翻页，不用换区域；章节名与进度跟随正文
- v1.2.0：同源多页面共享进度与设置，导入完成后可一键切到新书；支持调整下一段、回退和从头开始
- v1.2.0：导出 JSON 备份，可在其他浏览器合并恢复正文与进度。本机未选书时沿用备份里的当前书，原有阅读设置保留

## 开始读

1. 打开 **插件 → 小说摸鱼**，在选书菜单切换内置书，或导入自己的 EPUB / TXT / MD
2. 在「阅读区域类型」里勾选想读的区域（默认只勾「思考」）
3. 回到任意会话，点开一个思考或工具区域——原文下面就是阅读方框，书名、章节、进度和正文都在里面
4. 想继续读：点方框右上角的「下一段」；想在阅读框里滚动就先去「设置 → 聊天内阅读」打开「鼠标滚轮翻页」，正文到边界后继续滚会翻到下一段。收起再展开同一区域也会接着读，换一个区域同样接着往下

自动展开、或恢复展开的行保留原文但不会读小说，需要先收起，再主动展开。空选和关闭阅读都不消耗进度。

## 内置样书

下列两本直接显示在原有选书菜单，与自己导入的书统一切换、阅读和删除：

| 书名 | 作者 | 格式 | 大小 |
| --- | --- | --- | --- |
| [阿Q正傳（完整九章）](samples/ebooks/aq-zheng-zhuan.md) | 鲁迅 | 中文 MD | 62.8 KiB |
| [百万英镑及其他新故事（英文）](samples/ebooks/million-pound-bank-note.txt) | Mark Twain | TXT | 357.5 KiB |

两本都是纯正文加篇名/章名，首次离线加入书库；删除后刷新不恢复。默认书是中文《阿Q正傳》，打开第一页就是「第一章　序」。选书菜单的「书籍信息」显示书名、作者、格式和大小。

## 设置

| 区域 | 能做什么 |
| --- | --- |
| 书库 | 导入、切换、删除书籍，查看分段进度；v1.2.0另有调整进度、导出备份、恢复备份；1.4.0 起可在调整进度时按章节跳到章首 |
| 聊天内阅读 | 总开关；勾选阅读区域类型；同一区域续读开关；1.4.0 新增「鼠标滚轮翻页」开关（默认关闭） |
| 标题显示 | 调整主标题与补充文字（预设或自定义） |

## 安装

需要 DSH Web `>=0.2.1-rc.2 <0.3.0-0`、`>=0.3.0-0 <0.4.0-0` 或 `>=0.4.0-0 <0.5.0-0`（0.2.1-rc.2 起，含 0.2.2 各 rc、0.3.x 与 0.4.x 的预发布和正式版本）。

GitHub 固定版本安装：

```sh
dsh plugin --profile web add github:gongfpp/dsh-novel-fish#v1.4.1
```

也可以从 [发布页](https://github.com/gongfpp/dsh-novel-fish/releases) 下载 `gongfpp-dsh-novel-fish-1.4.1.tgz` 后离线安装：

```sh
dsh plugin --profile web add ./gongfpp-dsh-novel-fish-1.4.1.tgz
```

`web` 是 profile 名称，用别的 profile 时替换。

也可以从 npm 安装固定版本：

```sh
dsh plugin --profile web add @gongfpp/dsh-novel-fish@1.4.1
```

## 常见问题

**会不会消耗额度、或者把书发给模型？**
不会。插件只在浏览器里往已展开的原生行追加文本，不改会话内容，也不发起任何模型请求。

**会覆盖 AI 的思考原文吗？**
不会。原文在上，阅读方框在下。

**书和进度存在哪里？**
存在当前站点、当前浏览器的本地数据库里，服务端不保存。v1.2.0 起可在书库点「导出备份」，换浏览器后「恢复备份」。备份含完整正文，请私下保存，清理站点数据前先备份。

恢复先校验文件，再确认合并：不删除当前书籍；标题、格式和每段正文及章节信息完全一致的书复用现有副本并保留当前进度，新书保留备份进度。恢复只合并书籍，本机的开关、阅读类型、标题和当前书不会被旧备份覆盖；本机还没选书时才接上备份里的当前书。不支持超过 64 MiB 的整库 JSON，恢复期间请避免在其他页面操作书库。

**如何回退或重新读？（v1.2.0）**
选书后点「调整进度」，填写下次要读的段落号（从 1 开始），或选「回退一段」「从头开始」；有章节信息的书也可以直接选章，自动填入该章第一段。点「更新进度」确认后生效。已读完仍可回退。确认会清空各页面暂存的小说片段，不影响 AI 原文；下次主动展开从新位置读。

**同时开多个页面会抢进度吗？（v1.2.0）**
同浏览器、同站点共享下一段，不会各自重写旧进度；普通切换不会改动已经显示的片段。其他浏览器和不同域名不能自动同步，要使用备份。升级后请刷新所有旧页面，避免旧版代码继续写库。

**和别的阅读类插件冲突吗？**
会。多个插件抢同一个思考行时，请只启用一个。

**宿主版本不在支持范围会怎样？**
插件会失败关闭（不加载阅读行为），而不是静默降级或乱追加。

## 兼容与限制

- 声明范围 `>=0.2.1-rc.2 <0.3.0-0 || >=0.3.0-0 <0.4.0-0 || >=0.4.0-0 <0.5.0-0`。旧版阅读区在 `0.2.2-alpha.2` 实拍。设置、导入切换、进度弹窗与备份恢复曾在 `0.2.2-rc.1` 真实页面隔离验收。1.3.0 在 `0.3.0-rc.1` 验证了设置页、宿主加载与思考区追加阅读框；1.4.1 在 `0.4.0-rc.1` 与 `0.4.0-rc.2` 隔离 profile 验证了设置页完整渲染、宿主加载与 HTTP 接口。宿主契约探针在 `0.4.0-rc.1`、`0.4.0-rc.2` 与 `0.2.2-rc.1` 上均为 7 项通过，CI 固定运行 `0.4.0-rc.2`。
- `conversation.chat.reasoning.body` 是 `single` 作用域插槽：本插件与官方可选包 `cot-translation` 占同一个槽，同时启用只有优先级高的那个生效，请只装一个（详见[宿主适配与插槽说明](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/host-adapter.md)）
- 没有独立阅读页、阅读工具栏或独立的章节列表页，阅读就发生在对话里；1.4.0 起可在设置里按章节跳转进度
- 依赖宿主公开的可访问性锚点；宿主大版本更新后如果锚点变了，插件会检测不到而不是错误追加
- 键盘、悬停、触屏、展示模式切换等交互路径的补验记录见下方文档

## 更多文档

- [更新记录](CHANGELOG.md)
- [发布记录与安装验证](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/release.md)
- [真实页面交互验收（点击 / 悬停 / 键盘 / 触屏 / 展示模式）](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/interaction-paths-020.md)
- [宿主适配与插槽说明](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/host-adapter.md)
- [兼容验证矩阵](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/compatibility-017.md)
- [插件市场与自建索引](https://github.com/gongfpp/dsh-novel-fish/blob/main/docs/marketplace.md)

## 相关插件

- **[谢谢卡尔 · dsh-thanks-carl](https://github.com/gongfpp/dsh-thanks-carl)** — 任务完成后让卡尔从屏幕边缘探头道谢，顺带提醒喝水、吃饭、休息；纯本地，不调用模型。
- **[大白饭到账语音播报 · dsh-cost-voice](https://github.com/gongfpp/dsh-cost-voice)** — 每轮结束用大白饭或支付宝音色播报本轮估算花费。

## 开发

```sh
pnpm install
pnpm verify   # 构建浏览器 bundle 并跑全量测试
```

真实宿主集成测试需要把 `HOST_ROOT` 指向已安装的 DSH；CI 里已包含宿主契约探针作业。

`pnpm verify` 的回归测试覆盖阅读、滚轮翻页、章节跳转、书库迁移与备份恢复。早期双页面脚本 `scripts/test-browser-samples.mjs` 仍引用已移除的样书文件和界面，需要更新后才能运行。

`scripts/test-browser-host.mjs` 是手动开启的真实页面验收：设置 `GUI_URL`、`INSTALLED_PLUGIN_ROOT`、`PLAYWRIGHT_MODULE`，可用 `CHROME_EXECUTABLE` 指定浏览器。它只在独立浏览器中替换该插件的网络响应，不安装插件、不重启、不发模型消息。受认证保护的页面可指定 `AGENT_CDP_URL` 复用已登录 agent 浏览器的当前 GUI Cookie（仅内存，不输出或保存）；书库使用全新的隔离数据库。`CAPTURE_HOST` 可指定设置区截图路径。
