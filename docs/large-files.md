# 超过 100 MB 的工程怎么投？

文件由作者保管，社区目录展示下载地址、版本、大小和用法。机器人只整理你填的文字与链接，不会下载、执行或转存工程。

**已有公开下载地址？** 先在未登录的窗口试一下，再把地址填到[分享项目表单](https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml)的「工程包下载地址、版本与大小」。每个网址单独一行。纯文字笔记可以跳过这栏。

## 方案一　自己的 GitHub Releases

适合需要发新版的插件和工程。比如一个 350 MB 的 ZIP，可以直接作为发行版附件。

1. 打开自己的公开项目仓库。如果还没有，先[新建仓库](https://github.com/new)，选择 **Public** 并添加 README，这样就有一个可以发布的版本。只公开你有权分享的内容。
2. 在仓库首页右侧点 **Releases**，再点 **Draft a new release** 或 **Create a new release**。第一次发布时，在标签处输入 `v1.0`，选择创建这个新标签。
3. 填写版本标题、适用的软件版本和打开方法。将 ZIP 拖到发行版附件区，等上传完成，点 **Publish release**。
4. 打开发布页，确认 **Assets** 下面有自己上传的 ZIP。GitHub 自动生成的 **Source code** 压缩包只包含仓库文件。复制发布页地址，回表单填写。

**示例**　[Golden 双灯练习包](https://github.com/NexusNoya/creator-relay/releases/tag/golden-lights-v1.0) 体积较小，大文件也可以照这个格式填。

```text
https://github.com/NexusNoya/creator-relay/releases/tag/golden-lights-v1.0
Golden-Lights-v1.0.zip · 约 2.3 MB · Blender 4.4.3
解压后打开 Golden-Lights.blend，按 F12 渲染。
```

## 方案二　网盘或分卷

- **不想建仓库**　把文件放在自己管理的网盘或项目发布页。尽量选长期链接，只给下载权限。写明是否需要登录、有效期和公开提取方式。请勿填写私人账号、密码或带有临时访问令牌的地址。
- **单个文件达到 2 GiB**　可以使用网盘，也可以用 7-Zip 等工具分卷压缩，例如每卷 1900 MiB。把所有分卷上传到同一发行版，写清总数。下载者要把所有分卷放进同一目录，从第一卷开始解压。先在本地试解压一次。

## 发布前检查

用[随包说明](../kit/handoff.md)列明依赖、署名和使用条件。确认模型、贴图等都允许随包分发。换个目录[试开一次](../kit/reopen.md)，避免漏文件。若下载地址或目录标注的版本有变化，请在[更正与接力](https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml)里附上原条目及新内容。

GitHub 对 ZIP 等普通[投稿帖附件](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files)限 25 MB。[普通仓库文件](https://docs.github.com/zh/repositories/working-with-files/managing-large-files/about-large-files-on-github)通过网页上传限 25 MiB，Git 推送限 100 MiB。[发行版附件](https://docs.github.com/zh/repositories/releasing-projects-on-github/about-releases)每个须小于 2 GiB。详细操作见 [GitHub 发布指南](https://docs.github.com/zh/repositories/releasing-projects-on-github/managing-releases-in-a-repository)。

[去投稿](https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml) · [投稿指南](../CONTRIBUTING.md) · [项目目录](../catalog/README.md)
