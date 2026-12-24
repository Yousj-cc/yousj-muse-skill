# Yousj 技能目录（中文）

更新：2026-12-24。出处：思路来自用户转发的 20 条实用提示词文章，内容按既有规矩自家重写；通用规范在 长期工作规范，场景模式在技能 `yousj-work-os`。

实测盘点：本地自定义技能 114 个（含本次新增 yousj-work-os）、系统技能 59 个、自定义连接器 21 个。数字以 `ls` 实测为准，新增技能后本目录要同步改数。

## 20 条映射表

| 条 | 内容 | 状态 | 落点 |
|---|---|---|---|
| 01 | 关闭讨好、独立判断 | 部分覆盖→已补强 | 长期工作规范 工作规范补强 |
| 02 | 一手信息、交叉验证 | 部分覆盖→已补强 | 长期工作规范 + local-anysearch + verify_before_asserting |
| 03 | 自主执行 | 已覆盖 | SOUL.md + 思考 OS |
| 04 | 去 AI 味 | 已覆盖 | writing-helper + local-humanizer |
| 05 | 提前预测失败 | 真缺口→新建模式 | yousj-work-os 模式一 |
| 06 | 省钱算总成本 | 部分覆盖→已补强 | 长期工作规范 工作规范补强 |
| 07 | 事实/推测分开不编造 | 已覆盖 | verify_before_asserting + 思考 OS |
| 08 | GitHub 项目排雷 | 部分覆盖→新建模式 | yousj-work-os 模式二 + service_eligibility_precheck |
| 09 | 副业可行性 7 天验证 | 部分覆盖→新建模式 | yousj-work-os 模式三 + 既有接单规矩 |
| 10 | 任务断点续跑 | 部分覆盖→已补强 | 长期工作规范 + long_running_job_guard + 断点模板 |
| 11 | 防越聊越糊涂 | 部分覆盖→已补强 | 长期工作规范 + short_request_thread_check |
| 12 | 爆款作品拆解 | 真缺口→新建模式 | yousj-work-os 模式四 + yousj-motion-director |
| 13 | 自动化工作助理 | 部分覆盖→新建模式 | yousj-work-os 模式五 |
| 14 | 竞品深度分析 | 真缺口→新建模式 | yousj-work-os 模式六 |
| 15 | 自己检查自己返工 | 已覆盖 | muse-defect-loop + verify_before_asserting |
| 16 | 拒绝过度复杂 | 已覆盖 | 思考 OS「设置尽可能简单」 |
| 17 | 组建 AI 团队 | 部分覆盖→模式化 | yousj-work-os 模式七（子代理分工） |
| 18 | 专属审美 | 已覆盖 | yousj-ui-polish + vibe-motion-design + local-avoid-ai-design |
| 19 | 专属私人秘书 | 部分覆盖→模式化 | yousj-work-os 模式八 + 目标/跟踪/定时任务 |
| 20 | 整理技能库目录 | 本次新建 | yousj-work-os + 本目录 |

合计：已覆盖 6 条、补强/模式化 10 条、新建场景模式 3 条（05/12/14 为纯缺口，08/09/13 为部分覆盖升级模式）、整合新建 1 条。按任务口径：已覆盖 6 / 补强 7（01/02/06/10/11/17/19）/ 新建模式 6（05/08/09/12/13/14）/ 整合 1（20），共 20。

冲突处理：文章说「不要每步询问」与用户亲订「碰钱/账号/线上/不可逆先拍板」冲突时，以用户规矩为准；「省钱优先」与思考 OS 优先序冲突时，安全与正确在免费前面；去 AI 味不追检测分数，按 writing-helper 既有口径。

## 以后怎么一句话调用

- 「预测一下这个项目怎么死」→ 失败预测模式
- 「排雷这个 GitHub 项目：链接」→ GitHub 排雷模式
- 「这个副业 7 天怎么验证」→ 副业验证模式
- 「拆解这条爆款：链接」→ 爆款拆解模式
- 「盘点我哪些活能自动化」→ 自动化盘点模式
- 「竞品对比这几个：名单」→ 竞品深挖模式
- 「组队做这个项目」→ AI 团队分工模式
- 「整理我的待办」→ 私人秘书模式
- 写作直接说写什么，走 writing-helper；界面直接说精修，走 yousj-ui-polish；卡住直接说卡在哪，走 yousj-active-learning

## 现有技能分类目录（实测 114）

### 动效引擎 anim-*（33）
anim-anime、anim-audiowaveform、anim-babylon、anim-blender、anim-bullet、anim-canvas-record、anim-d3-interpolate、anim-ffmpeg、anim-ffmpeg-wasm、anim-gifenc、anim-gl-react、anim-godot、anim-konva、anim-lottie、anim-lume、anim-maath、anim-manim、anim-motion、anim-motion-canvas、anim-ola、anim-pixi-ease、anim-pixi-viewport、anim-proton、anim-react-postprocessing、anim-react-three-csg、anim-shifty、anim-svg-filter、anim-three、anim-three-mesh-bvh、anim-tonejs、anim-troika-text、anim-tweenjs、anim-twojs

### Remotion（13）
remotion-best-practices、remotion-captions、remotion-create、remotion-docs、remotion-interactivity、remotion-license、remotion-maps、remotion-markup、remotion-multimedia、remotion-render、remotion-saas、remotion-studio、remotion-upgrade

### 本地恢复/自建 local-*（27）
local-51la、local-anysearch、local-avoid-ai-design、local-brutalist-skill、local-clawemail、local-cloudcone、local-code-compressor、local-concise、local-frontend-design、local-gemini-focus-my-energy、local-gemini-generate-fresh-ideas、local-gemini-get-more-perspectives、local-gemini-match-my-writing-style、local-gemini-prep-for-meetings、local-geogateway、local-humanizer、local-mail-relay-monitor、local-minimalist-skill、local-redesign-skill、local-server-health、local-soft-skill、local-taste-skill、local-video-prompt-optimizer、local-x-api、local_design_aesthetics、local_gemini_prompts、local_roleplay_send_check

### Yousj 自研（8）
yousj-3d-video、yousj-active-learning、yousj-blender-modeling、yousj-edit-bridge、yousj-motion-director、yousj-ui-polish、yousj-work-os、yousj_site_launch_check

### 其他（33）
android_release_gate、baoyu-design、code-compressor、complete_output_delivery、concise、crypto_wallet_custody、design-md、douyin_comment_check、figma-designer、find-skills、honor_standing_authorizations、landing-page-design、long_running_job_guard、mail-relay-monitor、memory-curator、meyo-skill-finder、muse-defect-loop、no_canned_substitute_replies、open-harness-sync、production_deploy_guard、public_webcam_images、recovered-skill-notes、rented_hourly_compute_guard、rust-rewrite、server-health、service_eligibility_precheck、short_request_thread_check、upstream_quality_route、verify_before_asserting、vibe-motion-design、writing-helper、x-post-reader、zhaoyaojing

### 系统技能（59，系统技能目录）
含 documents、email-management、flight-booking、hotel-booking、shopping、scheduling、trip-planning、wide-research 等，完整名单以该目录 ls 为准；自定义连接器 21 个在 本地连接器目录。

## 做不到 / 需授权

- 付款、对外发布、删除数据、账号授权、绑卡实名：必须用户点头，技能不能自行执行
- 验证码、付款确认、实名步骤：用户本人做
- 提示词不能增加算力、不能解锁原本没有的权限
- 外部项目安装前先排雷，AGPL 等许可证冲突的代码不进自家产品
