# CubeLab 3D / 魔方实验室

一个原创的在线 3D 魔方学习与公式动画工具。MVP 使用 Next.js、TypeScript、Tailwind CSS、Three.js、@react-three/fiber、@react-three/drei、Zustand 和 Vitest 构建。

## 安装与运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

运行测试与构建：

```bash
npm test
npm run build
```

## 已实现功能

- 3x3x3 真实 cubie 状态模型，维护每个小块的位置和贴纸朝向。
- 3D 魔方视图：贴纸配色、黑色圆角小块、光照、柔和阴影、拖拽旋转、缩放、重置视角。
- 标准基础 Singmaster 解析：`U D L R F B`、`'`、`2`，支持无空格或部分无空格输入。
- 播放控制：播放/暂停、上一步、下一步、回到开头、跳到结尾、速度 0.25x 到 4x。
- 公式时间轴：当前步骤高亮，点击跳转到任意步骤状态。
- 公式工具：生成逆公式、复制逆公式、执行当前已播放步骤的逆公式、随机 scramble、重置 solved。
- 学习说明：当前 move 中文解释、顺时针观察规则、U/D/L/R/F/B 初学者提示。
- 浅色/深色模式、响应式布局、Toast 提示。
- 导出当前 Three.js canvas 为 PNG。
- GIF 导出接口与按钮预留。
- Vitest 单元测试覆盖公式解析、逆公式、状态更新、逆公式复原、重复转动回 solved。

## 第二阶段预留

- 高级公式：`M E S`、`x y z`、`Rw Uw Fw`、括号重复、commutator、conjugate。
- 六面颜色编辑与合法性检查。
- Kociemba/two-phase 求解器接入。
- 教学模式：白十字、第一层角块、第二层棱块、顶层十字、顶层还原。
- GIF/视频导出：尺寸选择、透明/纯色背景、是否显示公式文字。
- 分享链接：将公式压缩进 URL query。
- 中英文切换。

## 技术说明

### 公式解析

`lib/cube/parser.ts` 会去掉空白并逐字符扫描。每个基础面符号后可跟 `'` 或 `2`，生成结构化 `Move`，未来可在同一层扩展高级记号 AST。

### 魔方状态

`CubeState` 使用 27 个 cubie。每个 cubie 有整数位置 `x/y/z = -1/0/1`，以及贴纸的当前法线方向。执行 move 时先选择对应层，再围绕轴做 90 度整数旋转，避免浮点误差。

### 动画提交

3D 层在动画中临时旋转活动层 group。动画结束后调用 `commitMove`，将同一个 move 提交到真实 `CubeState`，再清空临时旋转角度。这样视觉动画和逻辑状态保持一致。

## 第三方依赖与许可

主要依赖均来自 npm：

- Next.js、React、TypeScript
- Tailwind CSS
- Three.js、@react-three/fiber、@react-three/drei
- Zustand
- Vitest
- lucide-react
- clsx

这些库通常使用 MIT 或兼容开源许可；正式发布前建议以 `npm view <package> license` 或依赖审计报告再次核对完整 license 清单。
