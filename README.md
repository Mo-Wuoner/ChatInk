# ChatInk · 拾句 — Windows Preview

[English](#english) · [简体中文](#简体中文)

**[Download for Windows · 下载 Windows 预览版](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.1.0/ChatInk-Windows-Preview.zip)** · [v0.1.0 · Pre-release](https://github.com/Mo-Wuoner/ChatInk/releases/tag/v0.1.0)

## English

### Why ChatInk? To make it easy to highlight and annotate AI conversations.

With ChatInk, the clearest explanations, sparks of inspiration, key points to review, and passages worth revisiting no longer get buried in long AI conversations.

![ChatInk highlights “Eat.” and adds a question mark to “Sleep.” while the AI keeps thinking](assets/chatink-en.gif)

*This animation shows ChatInk’s Windows controls on a simulated AI conversation.*

**Windows preview.** Use one app for ChatGPT desktop and ChatGPT on the web in Chrome or Edge. No browser extension is required. Desktop testing covered Codex mode in the Windows ChatGPT app. We verified selection and text positioning in a real ChatGPT conversation in Chrome. Save, scroll, tab switching and reload tests used sample pages in Chrome and Edge. Desktop Chat mode and a live Edge chat still need testing.

### Features

- 🖍️ **Multi-color highlighting** — Choose from five colors to organize what you mark.
- 💬 **Personal annotations** — Attach notes directly to selected text.
- 📌 **Scroll tracking** — Highlights hide as soon as ChatInk detects scrolling in either direction. They return after the text stops moving.
- 💾 **Persistent storage** — ChatInk saves annotations locally and restores them when it finds the original passage.
- 🔍 **Search and management** — Find, view, and edit saved annotations in one place.
- 🔒 **Privacy** — Your annotations stay on your device.
- 🚀 **Lightweight operation** — ChatInk runs independently in the Windows system tray.

### Using ChatGPT on the web

1. Keep ChatInk running and open a saved conversation at **chatgpt.com** in Chrome or Edge. Leave the address bar visible. Select text in a message and choose **Highlight** or **Add Note**.
2. Scroll, reload, or return to the same chat to see your annotations. The window must be in the foreground. Long chats may need time to load the original message.
3. To disable browser support, right-click the tray icon and uncheck **ChatGPT Web (Chrome / Edge)**. Desktop highlighting will keep working.

Only recognized conversation and share links with an ID are supported. New, temporary, and full-screen chats without a visible conversation address may not work. Web and desktop highlights are separate. **Alt + M** lists both.

### How it works

Right-click the ChatInk tray icon and open **Language / 语言**. Choose **English**, **简体中文**, or **System Default**. The default uses Simplified Chinese for Chinese Windows display languages and English otherwise. Your choice takes effect immediately and is remembered after restart. Changing the interface language leaves the contents of your notes untouched.

Select a passage and choose **Highlight** or **Add Note** from the floating toolbar. Pick one of five colors in the note editor. Hover over a highlight to read your note, or search across all saved passages and notes.

| Shortcut | Action |
| --- | --- |
| Alt + H | Highlight the selection in yellow |
| Alt + N | Add a note or edit a selected highlight |
| Alt + M | Search and manage annotations |

### Try the Windows preview

Download [ChatInk-Windows-Preview.zip](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.1.0/ChatInk-Windows-Preview.zip). Extract the folder to a location you plan to keep, then run **ChatInk.exe**. The app is unsigned, so Windows may show a warning.

Open a conversation in the Windows ChatGPT app or a supported browser and select a passage. Try **Alt + H**, scroll away and back, then use **Alt + M** to find the passage. To start ChatInk at sign-in, right-click its tray icon and select **Launch at Startup**.

### Privacy and feedback

ChatInk uses Windows UI Automation. While a chat with annotations is active, ChatInk detects mouse wheel movement without logging it. With web support enabled, it checks the active browser document URL and, for ChatGPT, the address bar to identify the chat before reading message text. It stores the web conversation ID, selected text, nearby text, color, and note as plain text under %LOCALAPPDATA%\ChatInk. It does not upload this data. Switching accounts or clearing browser history does not delete local notes. Highlights may be missing or misplaced. Desktop matches use surrounding text and can appear in another chat with identical wording.

If you report a problem in **Issues**, please include your Windows version and steps to reproduce it using sample text. Keep private conversations and note files out of reports.

This preview is free to try. Source code is not included.

---

## 简体中文

### 为什么开发 AI 拾句：让 AI 对话也能被高亮、批注。

有了拾句，AI 对话中那些精彩的解释、灵感的火花、复习的重点，以及值得反复回味之处，不再淹没在漫长的对话中。

![AI 还在思考如何伪装成人类。用拾句高亮“吃饭。”，给“睡觉。”批注一个问号。](assets/chatink-zh-CN.gif)

*动画使用模拟的 AI 对话页面，展示拾句的实际 Windows 控件。*

**Windows 预览版**　同一个程序可用于 ChatGPT 桌面端和 Chrome、Edge 中的 ChatGPT 网页版，无需浏览器扩展。桌面端已在 Windows 版 ChatGPT 的 Codex 模式下验证。已在 Chrome 的真实 ChatGPT 对话中验证选区和原文定位。保存、滚动、切换标签页和刷新恢复使用 Chrome、Edge 的示例页面测试。桌面端普通聊天模式和 Edge 真实对话仍待验证。

### 功能特性

- 🖍️ **多色高亮** —— 使用五种颜色区分不同类型的信息。
- 💬 **原地批注** —— 直接为选中的文字添加个人笔记。
- 📌 **滚动跟随** —— 检测到向上或向下滚动时，高亮会暂时隐藏。文字位置稳定后，高亮自动恢复。
- 💾 **持久化保存** —— 本地保存，再次打开时自动尝试恢复。
- 🔍 **批注管理** —— 集中搜索、查看和编辑历史标注。
- 🔒 **隐私保护** —— 批注数据保存在自己的设备上。
- 🚀 **轻量运行** —— 独立运行于 Windows 系统托盘。

### 在 ChatGPT 网页版使用

1. 保持拾句运行，用 Chrome 或 Edge 打开 **chatgpt.com** 上已有的对话，保持地址栏可见。选中消息内的文字，点击「高亮」或「写批注」。
2. 滚动、刷新或重新打开同一对话，拾句会尝试恢复高亮。请保持窗口在前台。长对话需要先加载相应的消息。
3. 如需关闭浏览器支持，右键点击拾句托盘图标，取消勾选「ChatGPT 网页版（Chrome / Edge）」。桌面端高亮仍可使用。

仅支持能识别对话 ID 的聊天链接和分享链接。没有固定地址的新对话、临时聊天、隐藏地址栏的全屏页面可能无法标注。网页版和桌面端分别定位高亮，按 **Alt + M** 可以查看两端保存的标注。

### 使用方法

右键点击拾句的系统托盘图标，打开 **Language / 语言**，选择 **简体中文**、**English** 或 **跟随系统**。默认跟随 Windows 显示语言，中文系统显示简体中文，其他系统显示英文。切换立即生效，重启后保留选择，原文和批注内容保持不变。

用鼠标选中文字，在浮动工具栏中点击「高亮」或「写批注」。编辑批注时可以选择五种颜色。鼠标悬停在高亮处即可查看批注，也可以搜索所有标注过的原文和笔记。

| 快捷键 | 操作 |
| --- | --- |
| Alt + H | 将选中文字标为黄色 |
| Alt + N | 添加批注，或编辑选中的高亮 |
| Alt + M | 搜索和管理全部标注 |

### 体验 Windows 预览版

下载 [ChatInk-Windows-Preview.zip](https://github.com/Mo-Wuoner/ChatInk/releases/download/v0.1.0/ChatInk-Windows-Preview.zip)，解压到准备长期保留的文件夹，双击 **ChatInk.exe**。程序尚未签名，Windows 可能会显示安全提示。

打开 ChatGPT 桌面端或支持的网页对话，选中一段文字，按 **Alt + H** 高亮。上下滚动后，按 **Alt + M** 找回刚才的标注。如果希望登录 Windows 时自动启动，右键点击拾句的托盘图标，勾选对应选项。

### 隐私与反馈

拾句通过 Windows UI 自动化接口定位文字。在带标注的聊天窗口处于前台时，拾句检测滚轮动作，不记录滚动历史。启用网页支持后，它会检查前台浏览器的页面地址，并在 ChatGPT 页面上核对地址栏，识别对话后再读取正文。网页对话 ID、选中的原文、前后文、颜色和批注以明文保存在 `%LOCALAPPDATA%\ChatInk`，不会上传。切换账号或清理浏览记录不会删除本机笔记。高亮偶尔可能遗漏或错位。桌面端仍依靠上下文匹配，相同段落可能在其他对话中被误标。

欢迎在 **Issues** 中反馈问题。请注明 Windows 版本，并用示例文字说明复现步骤，避免上传私人对话或批注文件。

本预览版可免费体验，不包含源码。
