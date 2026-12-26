# Golden · 两盏面光如何分工

**[下载双灯练习包（ZIP，约 2.3 MB）](https://github.com/NexusNoya/creator-relay/releases/download/golden-lights-v1.0/Golden-Lights-v1.0.zip)**　·　[版本说明](https://github.com/NexusNoya/creator-relay/releases/tag/golden-lights-v1.0)　·　[讨论与改作](https://github.com/NexusNoya/creator-relay/discussions)

《Golden》里有一盏大灯从下往上照，另一盏暖灯从侧面打过来。我们保留两盏灯的参数，换上带金属、瓷白和青绿色表面的几何结。试着关掉其中一盏，看看哪些地方的反光会消失。

![双灯同时开启，金色几何结的内圈和底部都有高光](Golden-preview.png)

*练习场景实渲。下载包里有可编辑的 Blender 工程、对照图和中文说明，不含原作人物、第三方贴图或插件。*

## 署名与分工

| 身份 | 署名 | 做了什么 |
| --- | --- | --- |
| 主创 | [NexusNoya](https://github.com/NexusNoya)（原作署名 Nexusnoya0） | 创作 Golden 原场景，设计下方白光与侧面暖光的双灯布置。 |
| 贡献者 | 创作接力 | 重建练习场景，制作几何结、相机、单灯对照图和教程。 |
| 投稿人 | [NexusNoya](https://github.com/NexusNoya) | 提供原工程与发布出处，确认独立练习版的公开范围。 |

[修改练习版教程](https://github.com/NexusNoya/creator-relay/edit/main/projects/golden/README.md) · [更正或补充署名](https://github.com/NexusNoya/creator-relay/issues/new?template=update.yml)

## 第一次打开

1. 点上方的**下载双灯练习包**，解压后用 Blender 打开 `Golden-Lights.blend`。本版用 Blender 4.4.3 制作并测试。
2. 按 **F12** 渲染。初始视图是普通实体预览，要看灯光效果请以渲染为准。渲染完成后按 **F11** 返回。
3. 在右上角展开 `01  Golden Lights`，选中名字以 **B** 开头的灯，点右侧属性区的绿色灯泡，把功率从 34.1 W 改成 0 W，再按 **F12**。试完改回 34.1 W。
4. 把 **A** 从 54.5 W 改成 0 W，观察另一张图。想回到双灯版本，把 A 恢复到 54.5 W 即可。

| 只开 A · 下方白光 | 只开 B · 侧面暖光 |
| --- | --- |
| ![下缘和内圈反光更明显](only-A.png) | ![左侧和顶端出现亮边](only-B.png) |
| 看左下方环带的内侧，宽大的白光托起了暗部。 | 看上方弧线和左边缘，暖光勾出了表面的转折。 |

## 换成自己的模型

先另存一份副本。展开 `02  Demo Knot`，选中里面唯一的几何结并删除。保留灯组和 `03  Camera`，导入自己的模型。把模型中心放在约 **(0, 0, 0.68 m)**，高度先调到 **1 m** 左右，按小键盘 **0** 切换相机视图检查构图。若已经在相机视图里，直接渲染即可。

只想把灯带进已有工程？在自己的文件中选「文件 → 追加」，打开练习文件，进入 `Collection`，只选 `01  Golden Lights`。先根据主体的位置平移整组灯。底灯从下方向上照，试灯时请留意地板是否挡光。

<details>
<summary>查看原场景的灯光参数，手动搭一遍</summary>

两盏都是方形面光。位置单位为米，旋转采用 XYZ 欧拉角。下表保留了原物体的缩放，输入尺寸后还要设置物体缩放。

| 参数 | A · 下方白光 | B · 侧面暖光 |
| --- | --- | --- |
| 功率 | 54.5 W | 34.1 W |
| 灯光尺寸 | 5.14 m | 2.04 m |
| 物体等比缩放 | 1.44016 | 1.44016 |
| 扩散角 | 94° | 63.2° |
| 线性 RGB | 1, 1, 1 | 1, 0.929, 0.8192 |
| 位置 XYZ | 0.3944, −0.7646, −0.8033 | −1.4578, −0.4677, 0.2078 |
| 旋转 XYZ | −180°, 0°, 0° | −51.0969°, −102.8452°, 60.0716° |

世界背景为线性灰 0.050876，强度 1。使用 Cycles、AgX 和 High Contrast。练习版新增 68 mm 相机，以 1440 × 900、64 采样和降噪输出。

</details>

## 原作、许可与接力

**Golden © 2026 Nexusnoya0** · [X 原帖（18+，含成人向内容）](https://x.com/Nexusnoya0/status/2116524526108659803) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

本练习版依原作的灯光和世界设置重新搭建，新增几何结、材质和相机，调整了输出尺寸与采样。这里提供的是独立练习版，未转载原始压缩包。练习版的授权不延伸到原工程中的第三方模型、骨骼或贴图。

可以按 CC BY 4.0 修改、再分享和商用这份练习。发布时请保留作者、许可和来源，并写明改动。可复制下面这段，再按实际情况改最后一句。

> 布光源自 Golden © 2026 Nexusnoya0，使用[双灯练习版](https://github.com/NexusNoya/creator-relay/tree/main/projects/golden)，许可为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。练习版重建灯光，新增几何结与相机。我未进一步修改。

做出了新版本？[分享你的改作](https://github.com/NexusNoya/creator-relay/issues/new?template=share.yml)，在「基于哪些作品」里贴本页链接，再说说你换了什么、为什么换。只想聊效果，也欢迎去[交流区](https://github.com/NexusNoya/creator-relay/discussions)。

[更多工程](../../catalog/README.md#工程) · [创作接力首页](../../README.md)
