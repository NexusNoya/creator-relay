![创作接力 · Creator Relay — 把做法留下，让下一位接着做。](assets/cover.png)

<p align="center">
  <strong><a href="catalog/README.md#仓库关联表">仓库关联表</a>　·　<a href="catalog/README.md">浏览项目</a>　·　<a href="https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml">分享项目</a>　·　<a href="https://github.com/NexusNoya/creator-relay/discussions">聊创作，找搭档</a>　·　<a href="https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml">更正与接力</a></strong>
</p>

**创作接力**把同好的工程、工具和做法放进一份公共目录。打开[仓库关联表](catalog/README.md#仓库关联表)，点项目名直达作者的仓库，点「投稿与分工」看谁做了什么。工程、代码和版本都由作者自己发布，社区只收录介绍和链接。

> **拿一份工程试试**　[Golden · Blender 双灯练习](projects/golden/README.md)
>
> 打开工程，关掉一盏灯，对比金属表面的反光。练习版只用几何体，附单灯对照图和换模型教程。

## 你想从哪里开始？

| 我想…… | 去这里 |
| :--- | :--- |
| 拆开一个作品看看它怎么做 | [工程](catalog/README.md#工程) · 场景、分层源文件、可编辑范例 |
| 少做几次重复操作 | [工具](catalog/README.md#工具) · 插件、脚本、小程序 |
| 找到能放进作品里的东西 | [素材](catalog/README.md#素材) · 模型、笔刷、预设、模板 |
| 跟着一套步骤把效果做出来 | [工作流](catalog/README.md#工作流) · 节点图、处理顺序、参数 |
| 看别人怎么解决棘手的问题 | [创作笔记](catalog/README.md#创作笔记) · 实验、取舍、踩坑记录 |

## 第一次分享

**用 Golden 看一遍投稿流程**　[看投稿人填了什么](https://github.com/NexusNoya/creator-relay/issues/1) → [看机器人提的 PR](https://github.com/NexusNoya/creator-relay/pull/2) → [预览表格中的一行](https://github.com/NexusNoya/creator-relay/blob/724243e8ad63f7e29b69e87b72696114d2818267/catalog/README.md#仓库关联表)

1. **在自己的公开仓库发布项目。** 例如，做了一个 Blender 插件，就把代码和用法放到自己的仓库。大工程可以用自己的 GitHub Releases 或网盘。[大文件怎么发](docs/large-files.md)
2. **填[分享项目表单](https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml)。** 保留标题里的 `[投稿]`，在后面写作品名。贴上 `https://github.com/用户名/仓库名`，介绍第一行用一句话写明用途，再补充用法、分工和使用条件。
3. **直接提交，默认自动提 PR。** 如果介绍是你写的，也愿意用 GitHub 账号公开署名，保留默认选项即可。机器人核对公开仓库和账号后，替你发起收录申请（PR）。维护者审核合并后，[仓库关联表](catalog/README.md#仓库关联表)就会多一行。

**代发别人写好的介绍，或不想成为提交作者？** 请在表单末尾改选「只发帖，由维护者手动收录」。两种方式的投稿帖和发帖账号都会公开。

**只分享经验？** 仓库栏留空，直接写下做法。自动投稿合并后，笔记会出现在[项目目录](catalog/README.md)对应的分类文件夹里。

发帖账号就是**投稿人**。主创、联合创作人和贡献者按实际分工署名，每人写一行「公开名字｜做了什么」。[看填写示例](CONTRIBUTING.md#署名怎么填)

填完表不用再提 PR。机器人只读取首次提交的内容，想改介绍请在[对应 PR](https://github.com/NexusNoya/creator-relay/pulls) 下留言。熟悉 GitHub 的朋友也可以跳过表单，[直接提 PR](CONTRIBUTING.md#第一次提-pr)。

每个仓库收录一次。发新版照常在自己的仓库操作，社区不会自动同步内容。目录信息有变化时再提交[更正](https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml)。

## 有改动，该交给谁？

| 想做的事 | 到哪里提交 | 谁来处理 |
| --- | --- | --- |
| 修改别人的插件、工程或工具 | 在关联表里点项目名，去原仓库提 PR 或反馈 | 该项目的维护者 |
| 增加目录条目、纠正署名或更新链接 | [投稿](https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml) 或 [更正](https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml) | 社区维护者 |
| 直接改这里的教程、模板或目录 | [第一次提 PR](CONTRIBUTING.md#第一次提-pr) | 社区维护者 |

PR 是请对方把你的修改合进项目。提交前看一眼仓库名，发到这里的 PR 不会自动转给其他仓库的作者。

如果你准备发一份工程，可以先复制[随包说明](kit/handoff.md)，再按[换个目录试开一次](kit/reopen.md)检查有没有漏文件。

## 想在别人的基础上再做一版？

先核对原作的使用条件。可以把改进交给原作者，也可以在许可范围内独立发布，用[改作记录](kit/remix.md)写清来源和变化。我们会把两个版本连起来，方便后来的人比较和选择。

同类项目可以并存。作者决定自己的更新节奏。愿意交接、想接手或发现链接失效，都可以提交[更正与接力](https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml)。

---

[投稿指南](CONTRIBUTING.md)　·　[社区约定](docs/rules.md)　·　[目录维护手册](docs/handbook.md)　·　[模板使用说明](kit/README.md)
