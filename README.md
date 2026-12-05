# 18Ziliao — GitHub Pages 网页 App

本版本按你提供的 SwiftUI 界面布局要求制作，使用原生 HTML、CSS、JavaScript，无需服务器。

## 文件结构（四个文件直接放仓库根目录）

```text
index.html
styles.css
app.js
README.md
```

## 部署

1. 解压 ZIP。
2. 将这四个文件直接上传到 GitHub 仓库根目录。
3. GitHub 仓库 → Settings → Pages。
4. Build and deployment 选择 Deploy from a branch。
5. Branch 选 `main`，目录选 `/(root)`，保存并等待发布。

## 当前交互

- 三个分类始终横向排列。
- 页面本身固定，不产生整页滚动。
- 只有分类中间的网站列表可以上下滚动。
- 列表内容不足时不会出现可滚动的空白区域；滚动边界限制在各自分类内。
- 每个分类底部的添加按钮固定，不随列表滚动。
- 单击网站条目打开对应网址。
- 长按网站条目约 0.65 秒显示删除确认框；电脑端也可右键打开删除确认。
- 删除确认框采用与整体深色渐变 UI 协调的样式。
- 数据保存在当前浏览器的 localStorage 中，不会自动跨设备同步。

注意：GitHub Pages 负责托管网页文件；用户添加的网站数据保存在该用户当前浏览器中。
