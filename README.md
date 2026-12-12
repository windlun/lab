# 🧪 Kiki's Lab

Kiki 的实验场 —— 装着各种捣鼓出来的小项目。

🔗 **实验室首页**：https://windlun.github.io/lab/

---

## 📁 目录结构

```
.
├── index.html          # 实验室总门户
├── README.md           # 本说明
└── miniapp/            # 小游戏合集
    ├── index.html      # 游戏厅导航首页
    ├── snake/
    │   └── index.html  # 霓虹贪吃蛇
    └── zombie/
        └── index.html  # 僵尸危机
```

## 🎮 项目列表

### Mini App · 小游戏合集

🔗 https://windlun.github.io/lab/miniapp/

两个纯前端小游戏，零依赖、零后端，打开网页就能玩，手机电脑都支持。

#### 🐍 霓虹贪吃蛇 · Neon Snake

🔗 https://windlun.github.io/lab/miniapp/snake/

在霓虹网格里追逐发光美食，越吃越快。

- **操作**：手机滑动控制方向 / 电脑方向键或 WASD，空格暂停
- **特色**：
  - 食物吃一个换一个色，带高光宝石质感
  - 🍗 大鸡肉随机出现，吃到等于 3 个普通食物
  - 偶尔多食物同屏，蛇头会张嘴咀嚼
  - 拖尾光带、吃到音效、难度选择
  - 关卡目标（第 1 关 10 个，每关 +10）
  - 最高分本地永久保存

#### 🧟 僵尸危机 · Zombie Crisis

🔗 https://windlun.github.io/lab/miniapp/zombie/

俯视角末日废墟生存射击，守住阵地抵挡一波波尸潮。

- **操作**：
  - 💻 电脑：WASD 移动 · 鼠标瞄准 · **空格射击** · R 换弹 · 1/2 切枪 · P 暂停
  - 📱 手机：左半屏虚拟摇杆移动 · 右半屏触摸瞄准射击 · 换弹/切枪按钮
- **特色**：
  - 手枪 + 散弹枪双武器，弹匣与换弹
  - 僵尸潮逐波递增，速度越来越快
  - 击杀掉血包，踩上回血
  - 得分 / 波次 / 击杀 HUD，Web Audio 实时合成音效
  - 原版僵尸危机3 废墟末日画风

---

## 🛠️ 技术栈

纯前端三件套 —— **HTML + CSS + JavaScript（Canvas）**，无任何第三方依赖和后端服务。

- 渲染：Canvas 2D
- 音效：Web Audio API 实时合成
- 存储：localStorage（最高分）
- 适配：响应式 + 设备像素比高清渲染

## 🚀 本地运行

```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 📦 部署

托管在 **GitHub Pages**，推送到 `main` 分支后自动更新。

---

Made with 💚 by Kiki
