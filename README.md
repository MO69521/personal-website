# 个人网站建设

陈蓝翔的个人网站：UI/UX 设计作品集，加上几个可以直接上手点的交互小实验。

## 页面

| 页面 | 地址 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 个人简介、精选作品、工作经历、小实验预览 |
| 作品 | `/work` | 全部作品，可以按类型筛选 |
| 作品详情 | `/work/<作品>` | 每个作品的背景、做法、结果和配图，底部可以切换上一个、下一个 |
| 小实验 | `/lab` | 渡口、小满、慢慢三个手机原型，以及「一个按钮，八种样子」状态演示 |
| 关于 | `/about` | 个人介绍、工作经历、我怎么做设计、擅长与工具 |

## 本地运行

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

- `npm run build`：检查能不能正常构建
- `npm run lint`：检查代码写法

## 修改内容

文字都集中在 `content/` 里，改文案不用动页面代码：

- `content/profile.ts`：名字、一句话介绍、邮箱、工作经历、教育背景、做事流程、擅长与工具
- `content/works.ts`：作品列表、分类、首页精选哪几个（`featured`）和详情页文字
- `content/lab.ts`：小实验的标题和说明，原型本身在 `components/prototypes.tsx`

图片放在 `public/` 里：

- `public/me/portrait.jpg`：头像
- `public/works/<作品>/cover.jpg`：作品封面；`01.jpg`、`02.jpg` 是详情页配图

样式都在 `app/globals.css`。

## 还在占位的内容

- 邮箱 `hello@example.com`，在 `content/profile.ts` 里改
- 头像和所有作品图都是 AI 生成的占位图，之后换成真实作品截图

## 技术

[vinext](https://github.com/cloudflare/vinext)（Next.js App Router 的写法，跑在 Vite 上）、React 19、TypeScript，样式是纯 CSS。
