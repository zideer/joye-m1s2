# joye-m1s2

《佳宜时光》初一下学期（M1-S2），35 篇原创儿童校园成长故事。初中篇第二册，骨架来自 joye-m1s1。

## 这一册讲什么

- 元宵节的灯还亮着，寒假结束了：报到日领新书，开学第一天，一封贴着燕子邮票的信落在传达室——上一册投进邮筒的信，真的比人先到。
- 春天一节一节地来：雨水后的迎春花、春分的昼夜均分、清明的艾草、谷雨的播种；五班的课间十分钟、几何课上第一条“平行线”、植树节栽下的那一棵小树。
- 五月到六月，日子越拉越长：母亲节的卡片、立夏的碰蛋、端午的粽子、最后一个儿童节、芒种的收与种、夏至最长的白天。
- 期末考试、大扫除、休业式，然后是暑假。班长秦朗的八百米终于及格；殷老师在学期末调走，全班唱了《送别》。
- 弟弟于清华从三岁七个月长到四岁：元宵看灯、春分分蛋糕、立夏碰蛋、端午包漏粽子。他参与的篇目不多，但每一篇都在。
- 这一册的主题是“接着长”：分开的朋友不用重逢的仪式，一个春天过去，荠菜、槐花、合欢都会自己长出来。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5186
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4186
```
