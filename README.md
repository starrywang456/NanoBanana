# Nano Banana - AI Image Editor

基于 Gemini 2.5 Flash Image API 的 AI 图像编辑器，使用自然语言描述来生成和编辑图像。

## 功能特性

- 🖼️ **图像上传**: 支持多种图像格式上传
- 🤖 **AI 图像生成**: 使用 Google Gemini 2.5 Flash Image API
- 💬 **自然语言编辑**: 用简单的文字描述来编辑图像
- 📱 **响应式设计**: 适配各种设备屏幕
- ⚡ **实时预览**: 快速生成和预览结果

## 技术栈

- **前端**: React 18 + Vite
- **样式**: Tailwind CSS + 自定义 CSS
- **图标**: Lucide React
- **AI API**: Google Gemini 2.5 Flash Image
- **SDK**: @google/genai

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd nano-banana
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 API 密钥

#### 方法一：环境变量（推荐）

1. 复制环境变量模板：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，填入您的 Gemini API 密钥：
```env
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

#### 方法二：界面输入

直接在应用界面的 "Gemini API Key" 输入框中输入您的 API 密钥。

### 4. 获取 Gemini API 密钥

1. 访问 [Google AI Studio](https://ai.google.dev/)
2. 登录您的 Google 账户
3. 创建新的 API 密钥
4. 复制密钥并保存到安全位置

### 5. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动。

## 使用方法

1. **设置 API 密钥**: 在界面中输入您的 Gemini API 密钥
2. **上传图像**: 点击上传区域选择要编辑的图像
3. **输入提示词**: 在文本框中描述您想要的图像变换
4. **生成图像**: 点击 "Generate" 按钮开始生成
5. **查看结果**: 生成的图像将显示在输出画廊中

## 示例提示词

- "将这张照片转换为油画风格"
- "添加夕阳背景"
- "将人物的头发颜色改为金色"
- "增加雪花效果"
- "将背景替换为海滩场景"

## 项目结构

```
nano-banana/
├── public/
├── src/
│   ├── App.jsx          # 主应用组件
│   ├── App.css          # 应用样式
│   ├── index.css        # 全局样式
│   └── main.jsx         # 应用入口
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── vite.config.js       # Vite 配置
├── .env.example         # 环境变量模板
├── .gitignore           # Git 忽略文件
└── README.md            # 项目说明
```

## 安全注意事项

⚠️ **重要**: 
- 永远不要将 API 密钥提交到版本控制系统
- 不要在生产环境中将 API 密钥暴露在客户端代码中
- 定期轮换您的 API 密钥
- 监控 API 使用情况和费用

## API 限制

- Gemini 2.5 Flash Image API 有使用配额限制
- 请查看 [Google AI Studio](https://ai.google.dev/) 了解最新的定价和限制信息
- 建议在开发时使用较小的图像以节省配额

## 故障排除

### 常见问题

1. **API 密钥错误**
   - 确保 API 密钥正确且有效
   - 检查 API 密钥是否有足够的权限

2. **网络连接问题**
   - 检查网络连接
   - 确保防火墙允许访问 Google AI API

3. **图像生成失败**
   - 尝试使用更简单的提示词
   - 检查上传的图像格式是否支持
   - 确保图像文件大小不超过限制

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License