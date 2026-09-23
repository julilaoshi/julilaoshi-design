# 居里老师设计 / julilaoshi-design

**把设计需求做成可编辑的页面，用 Affinity，也可以直接用 HTML。**

[载入 Skill](#载入-skill) · [试用 HTML 编辑器](https://julilaoshi.github.io/julilaoshi-design/web/) · [示例](examples/README.md)

公开版 **v3.0.0** 以 Affinity 与 HTML 为主线，保留 Pencil 兼容。提供通用编辑流程与交付检查，不包含作者个人审美、设计理念和私有方法。

[English](README.md) | 简体中文

## 演示

<img src="assets/editor-demo.gif" alt="原创示例修改中文标题前后" width="75%" />

打开 [web/index.html](web/index.html)，修改示例，保存 JSON，再导出 HTML。示例完整包含在仓库中。Affinity／HTML 新版视频演示：发布中。

## 能帮你做什么

- 根据你的内容和视觉偏好，制作或修改设计页面。
- 使用 agent 实际具备的 computer use 或已验证应用接口操作 Affinity。
- 在浏览器调整简单图层、保存可编辑 JSON 工程、导出独立 HTML 浏览稿。
- 按需继续已有 Pencil 项目。
- 检查文字、锁定对象、保存文件与导出结果。

## 载入 Skill

把下面这段复制给你的 coding agent：

```text
请载入 https://github.com/julilaoshi/julilaoshi-design。
先读 README.zh-CN.md 和 skill/SKILL.md。如果安装 Skill 目录，
请把 skill/references 和 skill/agents 与 SKILL.md 一起保留。
如果要用内置 HTML 编辑器，请保留整个仓库中的 web/ 目录。
此仓库不需要 npm 或 pip 安装。载入不代表允许安装软件、改变权限
或修改设计稿。确认 Skill 可读后先停下，等我给具体设计任务。
用中文回复。
```

载入后可以这样给任务：

```text
使用 julilaoshi-design，根据我提供的文案做一张 HTML 活动海报。
文字保持可编辑，给我预览、可编辑工程和最终 HTML。
使用我的视觉偏好，只询问会影响结果的缺失信息。
```

也可以手动下载：

```bash
git clone https://github.com/julilaoshi/julilaoshi-design.git
cd julilaoshi-design
```

`skill/` 包含完整指令及引用；浏览器编辑器在同一仓库独立的 `web/` 中。无需作者的私有 Skill 或参考库。

## 两条主线，一条兼容路线

| 路线 | 适合什么 | 需要什么 |
|---|---|---|
| **Affinity** | 原生可编辑稿、桌面精修 | 已安装且获许可的应用，以及 agent 的界面控制或已验证接口 |
| **HTML** | 浏览器编辑、可携带的视觉页面 | 浏览器；不用桌面设计软件或构建步骤 |
| Pencil 兼容 | 已有 `.pen` 或明确指定 Pencil | 官方 Pencil 和可用 MCP 工具 |

工具选择服从你的格式和现有文件；请求已经明确时，不再重复询问路线。

### Affinity 新旧版

流程覆盖新旧两代，已有 macOS **Designer 1.10.8** 与 **Affinity 3.3.0** 的有限操作记录：单对象改色、原生保存和重开；精确读回仅在已配置的新版路线中验证。这不代表所有版本、操作或文件互转完全一致。新版结构化接口为可选、单独配置，不随仓库提供。详见[验证范围](VALIDATION.md)。

Computer use 取决于你的 agent 和系统能力。Illustrator 等作为未来扩展，目前不宣称已验证支持。Affinity、Pencil 均为第三方产品，本项目是独立工作流。

### HTML 编辑器

直接打开 `web/index.html`，或通过本地静态服务器访问。支持简单图层移动、缩放、旋转、文字与常用样式修改、锁定、撤销和重做。**Save JSON** 保存工程，**Open project** 恢复 JSON 或已导出的 HTML，**Export HTML** 下载浏览稿。**Preview** 临时隐藏工具，可返回编辑。修改不会自动保存；浏览器阻止下载时，可从可见的备用框复制文件内容保存。编辑器不会把设计上传服务器。

内置示例不依赖外部图片或字体。它是轻量页面编辑器，不是完整矢量绘图或出版软件。

## 公开内容的边界

公开通用操作、基础排版提示、文件检查、中性示例和可复用代码。个人审美、设计理念、私有方法、提示词链、评价标准、案例库及私人材料不包含在内。你的作品使用你自己的需求和偏好。

## 维护与贡献

参见[维护说明](MAINTENANCE.md)、[贡献指南](CONTRIBUTING.zh-CN.md)、[更新记录](CHANGELOG.md)和[发布检查](PUBLIC_RELEASE_CHECKLIST.md)。报告问题请提供不含私人内容的最小示例及实际版本。

## 许可与品牌

代码与通用文档采用 MIT；第三方应用和资产遵守各自条款。参见 [LICENSE](LICENSE) 和 [BRAND_NOTICE.md](BRAND_NOTICE.md)。

## 找到居里老师


<p align="center">
  <a href="https://github.com/julilaoshi"><img alt="关注 GitHub" src="https://img.shields.io/badge/关注-GitHub-111111?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="https://github.com/julilaoshi/julilaoshi-design"><img alt="给仓库点星" src="https://img.shields.io/badge/给仓库-点星-f6c343?style=for-the-badge&logo=github&logoColor=111111" /></a>
</p>

| 平台 | 账号 / 入口 |
| --- | --- |
| 推特 / X | [@julilaoshi](https://x.com/julilaoshi?s=21) |
| Instagram / INS | [@julilaoshi](https://www.instagram.com/julilaoshi?igsh=d2lhZmhoMzNlOTlk&utm_source=qr) |
| B站 | [居里老师](https://space.bilibili.com/522623529) |
| Red Book | [居里老师](https://xhslink.com/m/ArTQH4nAado) |
| 公众号 | `居里生成` |
| 视频号 | `居里老师` |
