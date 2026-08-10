# Barkwave — 可编辑静态站

在浏览器里预览，在 Cursor 里改代码。

## 怎么改

| 想改什么 | 改哪个文件 |
|---------|-----------|
| 标题 / 文案 / 区块结构 | `index.html` |
| 颜色、字体、间距、圆角 | `css/styles.css` 顶部的 `:root` |
| 交互（导航、表单） | `js/main.js` |
| 图片 | `images/`（已用友好文件名） |
| Hero 视频 | `video/hero.mp4` |

## 本地预览

在项目根目录或本目录启动静态服务器后打开 `editable/`。

```bash
# 在 barkwave-site 目录
npx --yes serve editable -p 5173
```

然后打开 http://localhost:5173
