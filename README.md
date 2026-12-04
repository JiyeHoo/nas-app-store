<div align="center">

# NAS App Relay 社区应用商店

为 NAS App Relay 提供应用目录，让你在 NAS 应用中心发现、安装和更新应用。

[安装应用](#在-nas-上安装) · [浏览目录](#应用目录) · [发布应用](#发布规范) · [公开索引](https://raw.githubusercontent.com/JiyeHoo/nas-app-store/main/index.json)

</div>

## 在 NAS 上安装

迅雷私有云 NE200 使用 Linux ARM64。控制台需要 Node.js `24.9.0` 或更高版本。请按安装指南从 NAS App Relay 的 `master` 获取 v3.2.1 源码。GitHub Releases 中的 v3.0.0 尚未接入这个商店。 [控制台安装指南](https://github.com/JiyeHoo/nas-app-relay#install)

1. 打开 NAS 应用中心，在「应用商店」点击「刷新商店」。
2. 打开应用卡片，确认当前设备有可用的安装包，再选择版本、数据目录和访问方式，点击「立即安装」。
3. 在「安装进度」查看下载、校验与启动结果。安装完成后，从「我的应用」点击「打开」。

**更新和回退。** 刷新商店后，已托管应用如有兼容的更新，卡片会出现「有更新」。确认后，控制台校验安装包、重启应用，并沿用现有数据目录和访问地址。升级切换失败时，控制台会尝试恢复原版本。也可以在「我的应用 → 管理」回退到设备保留的旧版本。 [更新说明](https://github.com/JiyeHoo/nas-app-relay/blob/master/docs/app-store.md#在商店更新已安装的应用)

**NAS 下载慢或无法联网。** 刷新失败时，控制台使用当前商店源上次成功同步的缓存，首次无缓存时显示内置模板。可在「存储与设置 → 应用商店与 GitHub 下载」配置可信的 HTTPS 加速前缀。应用和版本已出现在当前目录时，也可以从其他电脑下载对应安装包，传到 NAS 后使用「导入离线安装包」校验，再回应用卡片安装。

## 应用目录

NE200 对应清单中的 `arm64`，Linux AMD64 对应 `x64`。每个版本可用的架构和安装方式以应用清单及控制台显示为准。

| 应用 | 你可以用它做什么 | 制品来源 |
| --- | --- | --- |
| <img src="apps/camera-viewer/icon.png" width="24" height="24" alt=""> [EasyNVR 摄像头与录像](apps/camera-viewer/manifest.json) | 接入米家摄像头或已有 EasyNVR 通道，查看直播、抓拍、录像和回放。 | [NAS Camera Viewer Releases](https://github.com/JiyeHoo/nas-camera-viewer/releases) |
| <img src="apps/dsh/icon.png" width="24" height="24" alt=""> [DeepSeek Harness](apps/dsh/manifest.json) | 在电脑和手机上与 AI 对话、预览文档并运行工作区任务。首次使用需要配置模型 API Key。 | [npm](https://www.npmjs.com/package/@deepseek-ai/dsh) · [PyPI](https://pypi.org/project/deepseek-harness-runtime-bin/) |
| <img src="apps/filebrowser/icon.png" width="24" height="24" alt=""> [FileBrowser 文件管理](apps/filebrowser/manifest.json) | 在浏览器中管理授权目录。上游项目已归档，商店使用其最终版。 | [FileBrowser Releases](https://github.com/filebrowser/filebrowser/releases) |
| <img src="apps/nas-iptv/icon.png" width="24" height="24" alt=""> [电视直播订阅](apps/nas-iptv/manifest.json) | 添加自己的直播源，在浏览器看电视、搜台和收藏，也可给电视提供局域网订阅。 | [NAS IPTV Releases](https://github.com/JiyeHoo/nas-iptv/releases) |
| <img src="apps/xray-proxy/icon.png" width="24" height="24" alt=""> [Xray 代理控制台](apps/xray-proxy/manifest.json) | 在容器内管理代理节点、测试站点连通性并配置分流。 | [NAS Xray Proxy Releases](https://github.com/JiyeHoo/nas-xray-proxy/releases) |

### 截图

| EasyNVR 四分屏直播 | Xray 代理总览 |
| --- | --- |
| ![EasyNVR 演示摄像头四分屏](apps/camera-viewer/screenshots/10-live.png) | ![Xray 代理控制台演示总览](apps/xray-proxy/screenshots/v204-01-overview.png) |

## 发布规范

> [!IMPORTANT]
> 商店仓库统一使用 `main`。所有上架、更新、下架、文档和索引改动直接在 `main` 完成。禁止创建或拉取工作分支、提交分支 PR，以及强推 `main`。外部贡献者可通过 Issue 提交应用与制品信息，由维护者校验并发布。 [提交 Issue](https://github.com/JiyeHoo/nas-app-store/issues/new)

商店保存应用清单、展示素材和公开索引。安装包由各应用仓库的公开 GitHub Release 分发，DeepSeek Harness 使用官方 npm 和 PyPI。Relay 根据索引选择适合当前设备的安装包，并校验 SHA-256。安装的应用以 Relay 的系统用户运行，部署时应使用自己信任的商店源。

### 上架或更新

1. **先发布安装包。** 在应用仓库发布带版本标签的公开 Release，验证正式下载地址，并计算实际上传文件的 SHA-256。NE200 的制品使用 Linux ARM64，按需提供 Linux x64。制品字节发生变化时发新版本，保留旧 Release 文件及校验值。
2. **同步商店 `main`。** 首次获取仓库用 `git clone --branch main --single-branch https://github.com/JiyeHoo/nas-app-store.git`。在已有检出中切到 `main`，编辑前执行 `git pull --ff-only origin main`。
3. **编辑清单和素材。** 新应用创建 `apps/<id>/manifest.json` 并提交图标与许可，可参考 [FileBrowser 清单](apps/filebrowser/manifest.json)。更新沿用原 `id`，在 `versions` 追加新版本。需要让新安装默认使用新版时，同步修改 `defaultVersion`。新增或下架应用时同步维护本页目录。
4. **生成索引并提交。** 用 Node.js 24 在仓库根目录执行以下命令，将清单、素材和生成的 `index.json` 放在同一个提交。将 `my-app` 换成实际应用 ID。

   ```sh
   node scripts/build-index.mjs &&
     git add apps/my-app index.json README.md &&
     git diff --cached --check &&
     git diff --cached
   ```

   生成和检查都通过后，提交并推送。

   ```sh
   git commit -m "上架 my-app 1.0.0"
   git push origin main
   ```

   如果其他维护者先推送了 `main`，先同步并整合远端改动，再重新生成和核对索引。

5. **核对发布结果。** 在 Actions 确认对应提交通过，再打开公开索引核对应用 ID、版本及制品。在目标设备刷新商店，验证卡片、安装和通过网关打开。更新时再用一个旧版本实例确认更新提示，以及更新后数据和原入口仍然可用。 [Actions](https://github.com/JiyeHoo/nas-app-store/actions/workflows/build-index.yml) · [公开索引](https://raw.githubusercontent.com/JiyeHoo/nas-app-store/main/index.json)

Actions 在每次推送到 `main` 后，用 Node.js 24 重建索引并与该提交中的 `index.json` 比较。索引漏更新时检查会失败。工作流只有读取权限。CI 检查清单和本地素材，Release 下载、安装包 SHA-256 和设备运行由维护者按上述步骤核验。

### 撤回缺陷版本与下架

| 场景 | 维护者操作 | 用户会看到什么 |
| --- | --- | --- |
| 撤回有缺陷的版本 | 从 `versions` 移除该版。如果它是 `defaultVersion`，改回一个可安装版本。重新生成索引并提交到 `main`。 | 刷新后不再收到该版的更新提示。已经装上该版的用户可回退到设备保留的版本。 |
| 下架应用 | 删除对应 `apps/<id>/`，同步更新 README，重新生成索引并提交到 `main`。保留历史 Release 制品。 | 刷新后社区目录移除该条目，设备上的实例和数据继续保留。如果 Relay 有同 ID 的内置模板，仍会显示内置条目。 |
| 撤销误提交 | 在 `main` 用 `git revert --no-commit <提交 SHA>` 撤销目标改动，重建并核对索引后提交。 | 客户端下次成功刷新时读取修正后的目录。 |

更新提示由 `versions` 中高于已装版本、且适合当前设备的版本决定。稳定版只提示稳定更新。仅调整 `defaultVersion` 无法撤回缺陷版本。

### 清单与素材约定

| 项目 | 填写要求 |
| --- | --- |
| ID 与版本 | 目录名和 `id` 一致，以小写字母开头，使用小写字母、数字和短横线，以字母或数字结尾，最多 63 字符。`dsh`、`custom`、`relay-system-config` 由平台保留。版本用 `X.Y.Z` 或 `X.Y.Z-prerelease`，`defaultVersion` 必须存在于 `versions`。 |
| 商店分类 | `category` 决定控制台的筛选分组，`categoryLabel` 用于卡片展示。应用确实属于同一组时才共用分类 ID。新增分类后，在控制台验证分类名称和筛选结果。 |
| 安装包 | 通用应用使用 `single-binary`，支持 `raw` 和 `.tar.gz`。`url` 填公开 GitHub Release 的具体标签和资产文件路径，`sha256` 填 64 位小写十六进制值，可用 `shasum -a 256` 计算。单件最多 384 MiB。归档仅含普通文件和目录，最多 2,000 个成员，普通文件解压总量最多 384 MiB。`binary` 填安装目录内的相对路径。 |
| 启动与访问 | 使用 `process` 和 `generic-process`，前台运行并监听 `127.0.0.1`，配置本地 HTTP 就绪探针。网关登录用 `relay-gateway-session`，按应用是否自己处理挂载前缀设置 `stripPrefix`。发布前从实际网关路径检查页面资源、API 和用到的 WebSocket。 |
| 数据目录 | `{{HOME_DIR}}` 用于私有配置，`{{WORKSPACE_DIR}}` 用于用户数据。`defaultDataSubdir` 用英文字母或数字开头，只含英文字母、数字、短横线或下划线，最多 63 字符。省略时使用应用 ID。`preferredStorage` 只在推荐机械硬盘时填 `hdd`，其余省略。 |
| 图标和截图 | 每款应用提交一张 `icon.png` 或 `icon.webp`，最大 256 KiB，旁边保留 `ICON-LICENSE`。`screenshots/` 选填，最多 6 张，每张最大 2 MiB，单边最长 4096 像素。图标和截图均为静态 PNG 或 WebP。截图名以英文字母或数字开头，可含短横线或下划线，用 `01-home.png` 等名称控制顺序。上传前移除私人信息。 |
| 公开索引 | `index.json` 由 [构建脚本](scripts/build-index.mjs) 生成，合并所有清单与图片的路径、大小和 SHA-256，上限 2 MiB。 |

### 图标来源与许可

| 应用 | 图标来源与许可 |
| --- | --- |
| EasyNVR | [来源说明](apps/camera-viewer/ICON-SOURCE.md) · [许可](apps/camera-viewer/ICON-LICENSE) |
| DeepSeek Harness | [上游图标](https://github.com/deepseek-ai/deepseek-harness/blob/ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c/apps/web/public/icon-192.png) · [许可](apps/dsh/ICON-LICENSE) |
| FileBrowser | [上游图标](https://github.com/filebrowser/filebrowser/blob/v2.63.23/frontend/public/img/icons/android-chrome-192x192.png) · [许可](apps/filebrowser/ICON-LICENSE) |
| 电视直播订阅 | [应用仓库](https://github.com/JiyeHoo/nas-iptv) · [许可](apps/nas-iptv/ICON-LICENSE) |
| Xray | [上游图标](https://github.com/XTLS/Xray-docs-next/blob/9c1e02f216d8ae9f59997d7cb31cf84a08a7ab40/docs/public/logo-light.svg)（已转为 PNG） · [许可](apps/xray-proxy/ICON-LICENSE) |

## 应用中心本体版本

`platform/nas-app-relay.json` 记录应用中心本体的稳定版和官方制品摘要。`scripts/build-index.mjs` 将它发布到索引的 `platform.console`，普通应用仍使用 `apps`。先在应用中心仓库发布并验证带标签的 Release，再将 `release-entry.json` 中的版本条目加入清单，更新稳定版指针并重新生成索引。 [应用中心 Releases](https://github.com/JiyeHoo/nas-app-relay/releases)
