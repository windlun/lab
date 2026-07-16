# 🎂 吹蜡烛许愿 · 生日惊喜（H5 网页版）

一个零依赖、纯前端的生日惊喜小网页：对着手机吹气吹灭蜡烛 → 飘落纸屑 → 写下愿望 → 生成可保存分享的祝福卡片。
**无需注册账号、无需审核**，部署到一个免费静态托管平台就能用，把链接发到微信里点开即可。

---

## ✨ 功能

- 🕯️ Canvas 绘制的摇曳蜡烛火焰
- 🎤 **麦克风吹气检测**：对着手机吹，火苗随音量变小直至熄灭
- 💨 **降级方案**：微信内置浏览器不支持麦克风时，自动切换为「按住吹气」按钮
- 🎉 吹灭后 Canvas 彩色纸屑飘落
- ✍️ 许愿输入框（最多 40 字）
- 💌 用 Canvas 合成生日祝福卡片，**长按图片即可保存 / 转发**

---

## 🏃 本地预览

```bash
cd birthday-candle
python -m http.server 8000
# 浏览器打开 http://127.0.0.1:8000
```

> 麦克风权限需要安全源，`localhost` 和 `https` 都可以，`file://` 直接双击打开会拿不到麦克风（此时会走「按住吹气」降级，功能仍可用）。

---

## 🚀 部署上线（免费，二选一）

### 方案 A：Vercel（最推荐，3 分钟）

1. 把 `birthday-candle/` 这个文件夹上传到 GitHub 新建一个仓库
2. 打开 [vercel.com](https://vercel.com) → 用 GitHub 登录 → 「Add New → Project」
3. 选中该仓库 → 直接「Deploy」
4. 部署完成后会得到一个 `https://xxx.vercel.app` 的链接，**自带 HTTPS**，麦克风可用

> 也可以装 Vercel CLI 后在该目录执行 `vercel --prod`，按提示登录即可。

### 方案 B：GitHub Pages

1. 上传到 GitHub 仓库
2. 仓库 Settings → Pages → Source 选 `main` 分支 `/root`
3. 等待几分钟，得到 `https://用户名.github.io/仓库名/` 链接

---

## 📲 添加到主屏幕（变成 App）

部署后（必须是 `https` 链接），它就已经是一个 **PWA** 了——可以像原生 App 一样「安装」到手机桌面：

- **iPhone / iPad（Safari）**：打开链接 → 点底部「分享」按钮 → 「添加到主屏幕」→ 桌面出现「吹蜡烛」图标，点开全屏运行、无地址栏
- **Android（Chrome）**：打开链接 → 地址栏右侧「安装」图标 / 菜单「安装应用」→ 直接生成桌面图标
- **离线可用**：首次打开后会缓存，之后断网也能玩

> 图标（`icon-192.png` / `icon-512.png` / `apple-touch-icon.png`）和 `manifest.json` 已备好，`service-worker.js` 负责缓存。想换图标只需替换那几张 PNG。

---

## 🎨 自定义

打开 `script.js`，最顶部有一个 `CONFIG` 对象，改这里就行：

```js
const CONFIG = {
  titleText: '🎂 生日快乐',
  subtitleText: '对着手机吹一口气，吹灭蜡烛许个愿吧～',
  starName: '亲爱的你',        // ← 改成寿星名字，会出现在卡片上
  brandText: 'from 一份小惊喜', // ← 卡片底部小字
};
```

想换主题色？改 `style.css` 里的 `:root` 变量（`--pink`、`--purple` 等）。

---

## ⚠️ 注意事项

- **微信里打开**：iOS / Android 微信内置浏览器对麦克风支持不一。若拿不到麦克风权限，页面会自动降级为「按住吹气」按钮，体验不受影响；建议也提示寿星「用系统浏览器（Safari / Chrome）打开体验更佳」。
- **保存卡片**：移动端长按生成的卡片图片即可保存到相册，再发朋友圈 / 发给朋友。
- 项目纯静态、零后端，数据全部本地，不会上传任何信息。

---

文件清单：
- `index.html` — 页面结构
- `style.css` — 样式（生日主题）
- `script.js` — 全部逻辑（蜡烛动画 / 麦克风 / 纸屑 / 卡片）
- `manifest.json` — PWA 应用清单（名称 / 图标 / 全屏）
- `service-worker.js` — 离线缓存
- `icon-192.png` / `icon-512.png` / `apple-touch-icon.png` — 应用图标
