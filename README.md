# 在线微信对话生成器

一个轻量的前端静态页面，用于生成微信聊天对话截图样式的演示与编辑。

演示地址：https://wechat.937788.xyz/

## 功能
- 可以添加不同用户角色进行对话
- 支持发送文字、语音、图片、红包、转账等
- 支持外观设置（标题、手机信号、电量、时间、背景等）
- 导出/预览聊天界面（静态页面）
- 已添加：顶部外部链接按钮（忆痕·发布页、Github）和页脚备案信息

## 开发者提示：
- 样式文件位于 `static/app/css/`，主要是 `app.css`、`zui.min.css`。
- 主要脚本为 `static/app/js/chat.bundle.js`（已打包/压缩）。
- 图片资源放在 `static/app/images/`（如用户头像、示例图片）。

## 项目结构（简要）
- index.html — 主页面
- static/
  - app/
    - css/
      - app.css
      - zui.min.css
    - js/
      - chat.bundle.js
      - common.bundle.js
    - images/ — 页面用图片资源

## 自定义与调整
- 修改顶部按钮或页脚文字：编辑 `index.html` 中相应节点。
- 调整页面配色与间距：编辑 `static/app/css/app.css`。
- 如果要修改功能逻辑，请编辑并重构 `static/app/js/chat.bundle.js`（建议用未压缩源码进行开发并重新打包）。

## 免责声明
本站内容仅供学习和交流，非商业用途。若从中引用或部署，请遵守相关法律法规。