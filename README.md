# 18Ziliao（GitHub Pages 版）

这是根据你提供的 SwiftUI 页面改写的纯前端网站，使用 HTML、CSS 和 JavaScript，不需要服务器或数据库，可以直接部署到 GitHub Pages。

## 功能

- 三个分类卡片，保留深色渐变、彩色边框和数量标签风格
- 添加网站名称和网址，自动补全 `https://`
- 点击网站名称，在新标签页打开网址
- 删除网站前会二次确认
- 网站列表和分类数量自动更新
- 使用浏览器 `localStorage` 保存数据
- 桌面端三栏布局，手机端自动变成纵向布局

## 上传到 GitHub 并启用 Pages

1. 在 GitHub 新建一个仓库，例如 `18ziliao`。
2. 解压本压缩包，把压缩包里的 `index.html`、`styles.css`、`app.js` 和 `README.md` 四个文件直接上传到仓库根目录，不要再套一层文件夹。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
6. 等待 GitHub Pages 发布完成，页面地址通常是 `https://你的用户名.github.io/18ziliao/`。

如果仓库名是 `你的用户名.github.io`，网址通常就是 `https://你的用户名.github.io/`。

## 数据保存说明

网站数据保存在当前浏览器、当前设备的 `localStorage` 中。GitHub Pages 只托管网页文件，不会自动把数据同步到其他设备或浏览器。清除浏览器网站数据也可能导致收藏内容丢失，重要内容请另行备份。

## 文件结构

```text
你的GitHub仓库/
├── index.html
├── styles.css
├── app.js
└── README.md
```
