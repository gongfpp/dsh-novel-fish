# DSH 插件市场接入

## 这是什么

DSH `0.2.1-rc.2` 的市场由用户信任并添加的静态 JSON 索引提供，默认没有索引源。这不是官方统一商店，也没有“提交一次就自动向所有用户展示”的流程。本项目发布自己的索引，不声称官方审核、推荐或收录。

- 索引地址：<https://raw.githubusercontent.com/gongfpp/dsh-novel-fish/main/index.json>
- 源码仓库：<https://github.com/gongfpp/dsh-novel-fish>
- 包名：`@gongfpp/dsh-novel-fish`

另见 [公共社区来源与收录进展](community-markets.md)：已向多个独立社区来源申请，并区分已合并目录、旧版自动收录、待审申请和可安装索引。本页下面介绍的仍是**项目自建索引**，不是主流公共目录。

## 在 DSH 内添加本项目自建索引

1. 在设置中的实验性功能启用「自定义插件市场」（若「发现」页尚未出现）。
2. 打开插件的「发现」页，通过索引源管理添加上面的 HTTPS 地址。
3. 选择该索引，找到「小说摸鱼 / Novel Fish」，查看版本、来源和兼容范围后安装。
4. 自建索引列到 **1.4.1**。先停用其他接管思考区域的阅读插件，再导入书籍并勾选阅读区域。

已添加本索引的用户刷新索引后查看 1.4.1；若显示旧版本，请核对索引 URL 和网络缓存，再刷新插件页面。0.1.0 保留供明确选择旧版本，不作为最新推荐版本。

目标 DSH 的发现页尚不提供原地升级：已安装旧版可用 README 的固定版本命令替换，或先卸载插件再从发现页安装。书库和进度属于当前站点的 IndexedDB，勿清除站点数据。

自建索引推荐 1.4.1，来源固定为标签源码提交 `5c9ccb0c6467f4b96042bf9183249988007c2734`；GitHub Release `v1.4.1` 已于 2026-12-31T11:44:37Z 公开（历史条目保留各自当时的记录）；0.1.4 的远端索引曾通过目标宿主官方解析器验证，推荐版本为 `0.1.4` 是当时的记录。1.4.1 适配 DSH 0.4（`engines.dsh` 覆盖到 `<0.5.0-0`，已在 `0.4.0-rc.1` 与 `0.4.0-rc.2` 实测），Git 来源安装不依赖 npm；npm 1.4.1 的发布状态见 [发布实测](release.md)。本轮未重跑 README 标签、固定提交与 DSH 安装命令的隔离安装，也没有新版真实市场卡片截图；README 的真实截图不替代市场发现/安装全流程验收。详见 [发布实测](release.md) 和 [分发结果](evidence/public-release-141-result.json)。

索引里的 Git 来源固定为完整提交 SHA，不使用浮动分支或可移动 tag。索引可随发布追加版本，但已有版本的源码提交不会悄悄替换。GitHub 安装不要求 npm scope 所有权，也不需要先发布 npm 包。1.0.0 起同时提供 npm 包（`@gongfpp/dsh-novel-fish@1.0.0`，与 GitHub 附件同一个 tgz）。

## 历史 0.1.0 的真实 DSH 显示

2026-10-22 已在现有 DSH Web `0.2.1-rc.2` 的「发现」页实际添加本索引，显示 0.1.0 版本和作者，安装按钮可用；下图只截取当时的真实插件卡片，不含账号、侧栏和会话，不是 0.1.4 的实拍证明。此操作没有安装到日常 profile，也没有改变原有阅读插件状态。安装动作在独立空 profile 中验证。

![真实 DSH 发现页中的小说摸鱼卡片](evidence/live-market.png)

## 格式与官方依据

本索引采用目标版本的 `format: 1` 契约，而不是把未来 master 的新增规则未经验证套进旧版宿主：

- [当前官方插件索引用户指南](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md)：截至 2026-10-26，仍由用户添加静态索引，不内置统一第三方目录。
- [目标宿主版本的官方索引校验器与格式契约](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.1-rc.2/packages/util/plugin-market-index/README.zh.md)
- [当前官方索引服务说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/boot/plugin-market/README.zh.md)

公开 HTTPS 索引已由目标版本的官方解析器验证，其生成的完整 SHA 安装命令已在空 DSH profile 中安装成功，详见 [发布记录](release.md)。添加索引不代表信任所有第三方代码；插件安装后以宿主权限运行，请先检查来源。此仓库添加 `dsh-plugin` topic 供发现，不向目前不接收外部 PR 的宿主源码仓库提交收录 PR。
