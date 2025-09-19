# Margelo 介绍页面

这是一个使用现代技术栈构建的专业介绍页面，展示了 Margelo 团队的能力和项目。

## 🛠️ 技术栈

- **Next.js** - React 框架
- **TypeScript** - 带类型的 JavaScript
- **Tailwind CSS** - CSS 框架
- **Lucide React** - 图标库
- **Embla Carousel** - 轮播组件库
- **Vercel** - 部署平台

## 🚀 功能特性

- 响应式设计，适配各种设备
- 现代化的 UI/UX 设计
- 平滑滚动导航
- 交互式项目轮播展示
- 联系表单（可集成 Formspree）
- 性能优化的图片和动画
- TypeScript 类型安全
- SEO 友好

## 📦 安装和运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 🎨 页面结构

1. **导航栏** - 固定顶部导航，支持移动端菜单
2. **英雄区域** - 团队介绍和核心信息展示
3. **技术栈展示** - Ingredients 区域，展示使用的技术
4. **项目轮播** - 使用 Embla Carousel 展示团队项目
5. **联系表单** - 可集成 Formspree 的联系表单
6. **页脚** - 公司信息和社交媒体链接

## 🔧 自定义

### 修改内容
- 在 `src/components/` 目录下的各个组件中修改内容
- 在 `src/app/layout.tsx` 中修改页面元数据

### 修改样式
- 使用 Tailwind CSS 类名进行样式调整
- 在 `src/app/globals.css` 中添加自定义 CSS

### 添加项目
- 在 `src/components/ProjectCarousel.tsx` 中的 `projects` 数组中添加新项目

## 🚀 部署

### Vercel 部署
1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 上导入项目
3. 自动部署完成

### 其他平台
项目可以部署到任何支持 Next.js 的平台，如 Netlify、AWS Amplify 等。

## 📝 环境变量

如果需要集成 Formspree 或其他服务，在 `.env.local` 中添加相应的环境变量：

```bash
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_id
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

MIT License