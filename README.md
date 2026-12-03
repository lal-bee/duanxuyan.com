# duanxuyan.com
段续延个人网站 · Personal Website

## 段续延 · Duan Xuyan

V0.1 · 个人主页、技术笔记、职业成长与生活记录。正式域名预留为 `duanxuyan.com`，当前使用本地预览。

## 本地运行

项目需要 Node.js 22.23.4 或更高版本以及 npm。

```powershell
npm ci
npm run dev
```

打开 <http://127.0.0.1:4321/>。如果端口已被占用，以终端输出的实际地址为准。

```powershell
npm run check
npm run build
npm run preview
```

## Markdown 内容

| 内容 | 目录 | 展示方式 |
| --- | --- | --- |
| 技术笔记 | `src/content/notes/` | 按日期排列，可按分类浏览 |
| 个人项目 | `src/content/projects/` | 项目列表与详情 |
| 生活随笔 | `src/content/essays/` | 随笔列表与正文 |
| 时间轴 | `src/content/timeline/` | 按日期从近到远显示 |

在相应目录下创建 `.md` 文件。笔记、项目和随笔的文件名会用作网址的一部分，建议使用简短的英文小写文件名。技术笔记使用以下 Markdown 格式填入真实内容。

```markdown
---
title: "填写标题"
description: "填写摘要"
date: "YYYY-MM-DD"
category: sql
draft: true
---

在这里写正文。
```

把 `date` 替换为实际日期。笔记的 `category` 可选 `sql`、`python`、`linux` 或 `industrial-software`，其他三个目录省略此字段。编辑完成后把 `draft` 改为 `false` 或省略该字段，页面会在下次构建时生成。

## Cloudflare Pages 构建参数

站点以静态模式构建。将来可在 Cloudflare Pages 把构建命令设为 `npm run build`，输出目录设为 `dist`。如需在 Pages 上构建，可将 `NODE_VERSION` 设为已验证的 `24.19.0`。也可使用本地构建生成的 `dist/` 目录作为静态上传产物。

- [Cloudflare Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages 直接上传](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## 首页配图

[雾山配图](public/images/misty-ridges.webp)由 ImageGen 内置工具生成，并压缩为 WebP。

<details>
<summary>生成提示词</summary>

Create a square fine-art editorial landscape photograph for the homepage of a minimalist Chinese personal website, intended to be cropped slightly to a 1.24:1 frame. Quiet high viewpoint across several overlapping densely forested mountain ridges in mist, with a distinctive near ridge rising gently to the right in the lower half and soft cloud threaded between the hills. The composition feels spacious and atmospheric, with ample luminous silvery grey mist in the upper half and darker spruce forest detail at the bottom and right. Muted cool eucalyptus greens and blue-grey, natural soft early morning light, subtle analog film texture, refined high-end photography. Avoid dramatic peaks, cyan saturation, people, buildings, roads, sun disc, lettering, frame, gradients overlay and watermark.

</details>
