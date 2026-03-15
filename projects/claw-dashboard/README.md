# Claw状态监控面板

基于Next.js的Claw系统状态监控面板，实时显示系统运行状态。

## 功能特性

- ✅ 实时系统状态监控
- ✅ 服务运行状态显示
- ✅ 自动刷新时间戳
- ✅ 响应式设计
- ✅ 暗色/亮色模式支持

## 技术栈

- **Next.js 14** - React框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标库

## 本地开发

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

## 部署

### Vercel部署（推荐）

```bash
# 登录Vercel
vercel login

# 部署项目
vercel

# 生产环境部署
vercel --prod
```

### 环境变量

无需特殊环境变量配置。

## 项目结构

```
claw-status-dashboard/
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx           # 主页
│   └── globals.css        # 全局样式
├── public/                # 静态资源
├── package.json          # 依赖配置
├── tailwind.config.js    # Tailwind配置
├── postcss.config.js     # PostCSS配置
├── next.config.js        # Next.js配置
└── tsconfig.json         # TypeScript配置
```

## 状态说明

### 服务状态
- 🟢 **在线** - 服务正常运行
- 🟡 **警告** - 服务存在问题但可用
- 🔴 **离线** - 服务不可用

### 监控项目
1. **Gateway服务** - OpenClaw网关
2. **QQ Bot连接** - QQ机器人连接状态
3. **定时任务** - Cron任务执行状态
4. **记忆系统** - 记忆文件状态
5. **技能系统** - 技能加载状态
6. **语音系统** - 语音功能状态

## 更新日志

### v1.0.0 (2026-03-15)
- 初始版本发布
- 基础状态监控功能
- 响应式界面设计
- Vercel部署支持

## 许可证

MIT License