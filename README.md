# 大学课程期末复习网页合集（Course Exam Review）

本仓库用于统一归档各门课程的交互式期末复习网页，按**课程名称独立建文件夹**区分，互不干扰，支持 GitHub Pages 直接在线访问，也支持下载后本地离线打开。

## 在线访问地址

- **总导航入口**：`https://LiuZou-bb.github.io/course-exam-review/`
- **高频电子线路**：`https://LiuZou-bb.github.io/course-exam-review/高频电子线路/`
- **数字信号处理（DSP）**：`https://LiuZou-bb.github.io/course-exam-review/数字信号处理/`
- **微机原理与接口技术**：`https://LiuZou-bb.github.io/course-exam-review/微机原理与接口技术/`

## 目录结构

```text
course-exam-review/
├── index.html                  # 多课程总导航入口页
├── .nojekyll                   # 禁用 Jekyll 处理，原样托管静态资源
├── 高频电子线路/                # 高频电子线路纯静态离线复习网页（92+10题双乱序/四大题原题与固定套路/余弦查表/比例鉴频SVG/100分禁计算器模考）
│   ├── index.html
│   ├── assets/
│   ├── data/
│   └── tools/
├── 数字信号处理/                # 数字信号处理复习网页 + 整理后的讲义/纯干货考点版/模拟试卷
│   ├── index.html
│   ├── assets/
│   ├── data/
│   └── 资料/
└── 微机原理与接口技术/          # 微机原理与接口技术复习网页（同步自历史仓库）
    ├── index.html
    ├── styles.css
    └── js/
```

## 后续新增课程方式

1. 在仓库根目录新建独立课程文件夹（如 `信号与系统/`），放入该课程纯静态网页文件（使用相对路径，入口为 `index.html`）。
2. 在根目录 `index.html` 中新增一张对应课程的卡片链接即可。
