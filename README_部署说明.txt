小小探索家 · 家庭学习中心 v1.0（GitHub Pages 版）

1. 登录 https://github.com/ 并创建仓库 family-learning-center。
2. GitHub Free 建议选择 Public；GitHub Pages 网站会公开访问，不要上传孩子个人隐私。
3. 将本 ZIP 解压，把其中所有文件（尤其 index.html）上传到仓库根目录。
4. 仓库 Settings -> Pages -> Build and deployment：
   Source 选 Deploy from a branch；Branch 选 main；目录选 /(root)，然后 Save。
5. 等待发布，Pages 页面会显示 Visit site。项目网址通常为：
   https://你的GitHub用户名.github.io/family-learning-center/
6. iPad 用 Safari 首次联网打开网址，等待加载后选择分享 -> 添加到主屏幕。
7. 首次缓存后开启飞行模式测试。以后手动上传新文件并 Commit changes，网站会重新发布。

项目文件：
- index.html：首页
- manifest.json：PWA 配置
- service-worker.js：离线缓存
- .nojekyll：静态文件发布标记
- icons/：应用图标
- apps/：后续放学习网页

说明：本版各分类入口暂为占位；探索次数仅保存在当前设备浏览器，不跨设备同步。首次访问必须联网，离线能力请在实际 iPad 上测试。
