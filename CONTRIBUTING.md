# 参与绘境 · Contributing

[简体中文](README.md) · [English](README.en.md)

## 推荐游戏或纠正资料

- [推荐游戏](https://github.com/ALIENS32/game-art-atlas/issues/new?template=game.yml)时，请提供游戏名、官方页面和具体的视觉观察。例如「黄昏场景把树干画成深色剪影，让山口的风标更醒目」。也可以指出同类游戏采用了什么不同的做法。
- [报告问题](https://github.com/ALIENS32/game-art-atlas/issues/new?template=report.yml)时，用风格链接或截图编号定位。涉及奖项、译名或图源的更正，请附可核对的来源。遇到网页故障时，请写明操作步骤、浏览器和设备。
- 提交前可以先[搜索现有讨论](https://github.com/ALIENS32/game-art-atlas/issues)。只需提供图源链接，无需上传游戏资源包、个人收藏或项目文件。

## 修改网站

1. 从最新的 `main` 创建分支。按 [README](README.md#本地运行) 启动本地预览。
2. 一次提交聚焦一个问题。页面结构、样式和交互分别在 `index.html`、`atlas.css`、`app.js`。图鉴数据在 `catalog.js`。
3. 修改图鉴条目时保留已有编号。收藏通过截图编号关联图片。核对风格、游戏、截图之间的对应关系，确保 `images/` 和 `thumbs/` 下有同名 WebP 文件。添加新图片前先说明来源和使用权限。
4. 在桌面和窄屏检查改动。按涉及的功能验证筛选、详情、收藏导入导出和提示词复制。调整页面资源后，同步更新 `index.html` 中对应的缓存版本参数。
5. 提交 Pull Request，说明修改原因、验证结果和相关 Issue。视觉改动请附截图，文档修改请同步检查中英文入口。

## Contribute in English

[Suggest a game](https://github.com/ALIENS32/game-art-atlas/issues/new?template=game.yml) with an official link and one visual detail worth comparing. For [corrections and bugs](https://github.com/ALIENS32/game-art-atlas/issues/new?template=report.yml), include the style URL or screenshot ID, a source or reproduction steps, and the expected result. English submissions are welcome.

For a pull request, branch from `main`, [preview locally](README.en.md#run-locally) and keep the change focused. Preserve existing IDs so saved collections continue to work. Check matching WebP files in `images/` and `thumbs/` and document the source and permissions for new artwork. Test affected flows on desktop and mobile. Update cache parameters for changed site assets and check both READMEs when editing documentation.

## 贡献与许可 · Licensing

请仅提交你有权贡献的材料。提交前请核对[授权范围](NOTICE.md)。网站代码采用 [MIT](LICENSE)，原创图鉴分析与提示词采用 [CC BY 4.0](LICENSE-CONTENT)。引用或改编他人内容时，请附上原作者、来源、许可和修改说明。

Please contribute only material you have the right to share under the [applicable terms](NOTICE.md#english). Code uses [MIT](LICENSE). Original analysis and prompts use [CC BY 4.0](LICENSE-CONTENT). Credit third-party sources and identify their licenses and any modifications.
