# ChatInk · AI 拾句

[English](#english) · [简体中文](#简体中文) · [v0.2.1 Preview](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.2.1)

**[Download for Codex++ · 下载拾句扩展](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.2.1/chatink-native-v0.2.1.zip)**

## English

### Highlight and annotate AI conversations

Sometimes the part of a long answer you want to keep is a single sentence. Select it, pick a color, and write a note right there. Press **Alt + M** to search for it later, even across conversations.

![ChatInk highlights Eat and adds a question mark to Sleep in a simulated Codex chat](assets/native-en.gif)

*The demo uses the extension’s controls on a simulated conversation.*

### Which version should I use?

- **Codex desktop with [Codex++](https://github.com/BigPizzaV3/CodexPlusPlus)** — Try [v0.2.1](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.2.1). The extension uses the CSS Custom Highlight API to keep highlights visible while scrolling, with no separate ChatInk process. Tested on Windows with Codex++ 2.9.13.
- **ChatGPT in Chrome or Edge on Windows** — The [older Windows preview](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.1.0) supports saved chats. Its external overlays can slow down long conversations. If you experience lag, exit ChatInk from the system tray. [Windows instructions](https://github.com/Mo-Wuoner/ChatInk/blob/v0.1.0/README.md#english).

### Install the Codex++ extension on Windows

**Community listing** — In Codex++, open Extensions → Community and search for **ChatInk Native** by **Mo-Wuoner**. Review the page script, install, and enable it. If the listing is still indexing, use the manual steps below.

1. Install Codex++ from its project page if needed. This is a third-party host. Review the host and extension before running them. Exit the older ChatInk tray app if it is running.
2. [Download the extension ZIP](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.2.1/chatink-native-v0.2.1.zip) under **Assets**. Extract its two files into `%APPDATA%\Codex++\user_scripts\chatink-native\`. Both `codexpp.json` and `main.js` should be directly inside this folder.
3. Open Codex++ and enable **ChatInk Native** under local extensions. Launch Codex through Codex++. If already attached, use the extension reload button. Save your work before restarting Codex.
4. Open a saved conversation and select text within one message. Choose **Highlight** or **Add note**. Click a highlight to change its color, edit the note, or delete it.

| Shortcut | Action |
| --- | --- |
| Alt + H | Highlight the selection in yellow |
| Alt + N | Add a note and choose from five colors |
| Alt + M | Search highlighted text and notes in the current chat or all chats |

The interface follows your client language (Chinese or English). Open the original conversation to edit a result from another chat. To stop using the extension, disable it in Codex++ and reload extensions.

### Storage and preview limits

ChatInk stores selected text, nearby text, notes, colors and message and conversation identifiers in local page storage in plain text. The extension makes no network requests. Clearing app data can erase annotations. Use a separate backup for important material. Existing Windows notes do not migrate automatically. The web archive is empty unless populated separately.

The extension needs a conversation ID and a supported message layout. It restores highlights as messages load. Changed text, repeated passages, or client updates can prevent a match. This preview is free to try. ChatInk is an independent project by Mo-Wuoner.

[Report a problem](https://github.com/Mo-Wuoner/ChatInk/issues) with your Codex and Codex++ versions and steps using sample text. Keep private conversations out of reports.

---

## 简体中文

### 为什么开发 AI 拾句？让 AI 对话也能被高亮、批注。

有了拾句，AI 对话中那些精彩的解释、灵感的火花、复习的重点，以及值得反复回味之处，不再淹没在漫长的对话中。

![用拾句高亮吃饭，给睡觉批注一个问号](assets/native-zh-CN.gif)

*动图在模拟对话中展示扩展的实际操作界面。*

### 选择版本

- **通过 [Codex++](https://github.com/BigPizzaV3/CodexPlusPlus) 启动 Codex 桌面端**，推荐 [v0.2.1 扩展预览版](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.2.1)。原生高亮随文字滚动，无需单独运行拾句后台程序。已在 Windows 和 Codex++ 2.9.13 上测试。
- **在 Windows 的 Chrome 或 Edge 里使用 ChatGPT**，可用[旧版 v0.1.0](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.1.0) 标注已保存的对话。旧版通过外部覆盖层显示高亮，长对话可能变慢。遇到卡顿时，请从托盘退出拾句。[旧版使用说明](https://github.com/Mo-Wuoner/ChatInk/blob/v0.1.0/README.md#简体中文)

### 在 Windows 上安装 Codex++ 扩展

**社区安装**　打开 Codex++ 的「万物皆拓展 → 社区拓展」，搜索 **ChatInk Native** 或 **拾句**，核对作者 **Mo-Wuoner**，查看页面脚本权限后安装并启用。如果暂时搜不到，可按以下步骤手动安装。

1. 如尚未安装 Codex++，可从上方项目主页获得。Codex++ 是第三方工具，运行前请确认信任它和扩展。如果正在使用旧版拾句，先从托盘退出。
2. [下载拾句扩展 ZIP](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.2.1/chatink-native-v0.2.1.zip)，将其中的 `codexpp.json` 和 `main.js` 直接解压到 `%APPDATA%\Codex++\user_scripts\chatink-native\`，避免多套一层文件夹。
3. 打开 Codex++，在「万物皆拓展 → 本地」启用 **ChatInk Native · 拾句**。通过 Codex++ 启动 Codex。如果已挂载，点击「热重载拓展」即可。需要重启时请先保存工作。
4. 打开已有对话，选中一条消息里的文字，点击「高亮」或「写批注」。点击已有高亮，可以修改颜色、编辑或删除批注。

| 快捷键 | 功能 |
| --- | --- |
| Alt + H | 将选中文字标为黄色 |
| Alt + N | 写批注，选择五种高亮颜色 |
| Alt + M | 搜索当前对话或全部对话中的原文和批注 |

界面跟随客户端语言显示中文或英文。其他会话的搜索结果只读，请回原对话编辑。停用时，在 Codex++ 关闭拾句并热重载。

### 数据与预览版限制

拾句通过本地页面存储，以明文保存选中文本、前后文、批注、颜色、会话和消息标识。扩展本身不发起网络请求。清理应用数据可能删除批注，请另行备份重要内容。旧版 Windows 标注不会自动迁移，「网页归档」默认是空的。

扩展需要可识别的会话 ID 和消息结构。原文加载后会尝试恢复高亮。原文变化、重复段落或客户端更新可能影响定位。当前预览版可免费体验。

欢迎在 [Issues](https://github.com/Mo-Wuoner/ChatInk/issues) 反馈问题，注明 Codex 和 Codex++ 版本，尽量使用示例文字，避免公开私人对话。

© 2026 Mo-Wuoner. All rights reserved.
