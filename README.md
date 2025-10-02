# 个人简历网站

一个具有现代设计感的个人简历网站，采用星光宇宙背景，包含引导页和详细简历页。

## 本地开发

### 环境要求
- Node.js (v14+)
- pnpm (推荐) 或 npm/yarn

### 安装依赖
```bash
pnpm install
# 或
npm install
# 或
yarn install
```

### 启动开发服务器
```bash
pnpm dev
# 或
npm run dev
# 或
yarn dev
```

开发服务器将在 http://localhost:3000 启动。

## 生产构建与部署

### 构建生产版本
```bash
pnpm build
# 或
npm run build
# 或
yarn build
```

构建完成后，生成的静态文件将位于 `dist` 目录中。

### 服务器部署

#### 方法1: 使用静态服务器
将 `dist` 目录中的所有文件上传到您的服务器，使用 Nginx、Apache 或其他静态文件服务器提供服务。

#### 方法2: 使用简单的 Node.js 服务器
1. 将整个项目上传到服务器
2. 安装生产依赖:
   ```bash
   pnpm install --production
   ```
3. 使用任何静态文件服务器包，如 `serve`:
   ```bash
   pnpm add -g serve
   serve -s dist -l 80
   ```

## 项目结构
- `/src/pages` - 页面组件
- `/src/components` - 可复用组件
- `/src/index.css` - 全局样式
- `/src/App.tsx` - 应用入口组件