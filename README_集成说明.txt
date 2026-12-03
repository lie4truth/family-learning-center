# 小小探索家 · 三个网页集成更新包

## 包含内容
- `index.html`：学习中心首页，已把「汉字与国学」「英语启蒙」「考古探险」三个入口连接到真实页面
- `apps/qianziwen/index.html`：千字文 · 看图识字
- `apps/english/index.html`：Little Explorer English 离线教学版
- `apps/archaeology/index.html`：皇家世界考古大寻宝
- `service-worker.js`：缓存版本升级为 `little-explorer-v2`，三个页面加入核心预缓存

## 合并到 GitHub Desktop 的本地项目
1. 先在 GitHub Desktop 对现有项目执行 `Fetch origin`，确认没有未提交的本地修改。
2. 解压本更新包。
3. 将解压出的 `index.html`、`service-worker.js` 和 `apps` 文件夹复制到本地 `family-learning-center` 项目根目录。
4. 如果 Windows 提示覆盖，确认覆盖这两个同名文件；`apps` 文件夹选择合并，不要删除里面已有的其他文件。
5. 回到 GitHub Desktop，检查变更列表。应包含首页、Service Worker 和三个新页面。
6. Summary 填写 `Add three learning pages`，点击 `Commit to main`，再点击 `Push origin`。
7. 等待 GitHub Pages 部署完成后，联网打开网站测试三个入口。

## 离线测试
- 新版本首次打开时必须联网，让 Service Worker 安装并缓存页面。
- 分别点开三个学习页面，确认内容能完整显示，再关闭网页。
- 重新打开学习中心后，尝试飞行模式测试。
- 考古网页使用 `https://cdn.tailwindcss.com`，Service Worker 会尝试缓存该 CDN 脚本；首次联网时请确认页面样式已正常显示，再进行离线测试。
- 不要为了更新而随意清除 Safari 网站数据，否则会删除已缓存的离线内容。

## 注意
- 这是给现有 GitHub Pages 项目合并的更新包，不是一个新的 Git 仓库。
- 请保留项目原有的 `manifest.json`、`icons` 文件夹和其他学习内容。
