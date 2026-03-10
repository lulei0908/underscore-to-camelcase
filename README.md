# 下划线转驼峰命名工具 - Chrome插件

一个简单的Chrome浏览器插件，用于将下划线命名格式转换为驼峰命名格式。

## 功能特点

- 🔄 快速将下划线命名转换为驼峰命名
- 📋 一键复制转换结果
- 🎨 美观的用户界面
- ⚡ 支持回车键快速转换

## 安装方法

1. 下载或克隆此项目到本地
2. 打开Chrome浏览器，进入扩展程序管理页面 (`chrome://extensions/`)
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目文件夹
6. 插件安装完成，可以在浏览器工具栏看到插件图标

## 使用方法

1. 点击浏览器工具栏中的插件图标
2. 在输入框中输入下划线命名的文本（例如：`hello_world`）
3. 点击"转换"按钮或按回车键
4. 转换结果会显示在下方区域
5. 点击"复制结果"按钮将结果复制到剪贴板

## 示例

| 输入 | 输出 |
|------|------|
| `hello_world` | `helloWorld` |
| `my_variable_name` | `myVariableName` |
| `user_first_name` | `userFirstName` |
| `work_buddy` | `workBuddy` |

## 项目结构

```
下划线转驼峰命名工具/
├── manifest.json          # 插件配置文件
├── popup.html             # 弹出窗口HTML
├── popup.css              # 样式文件
├── popup.js               # 功能逻辑
├── icons/                 # 图标目录
│   ├── icon16.png         # 16x16图标
│   ├── icon48.png         # 48x48图标
│   └── icon128.png        # 128x128图标
└── README.md              # 说明文档
```

## 技术说明

- 使用Chrome Extension Manifest V3
- 纯前端实现，无需后端服务
- 支持现代浏览器剪贴板API
- 响应式设计，适配不同屏幕尺寸

## 开发说明

如需修改或扩展功能，请确保：

1. 修改代码后重新加载扩展程序
2. 测试所有功能是否正常工作
3. 更新版本号在manifest.json中

## 许可证

MIT License