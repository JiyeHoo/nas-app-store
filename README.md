# NAS App Relay 社区应用商店

NAS App Relay 通过 GitHub 读取应用清单，从 Release 下载制品。控制台 v3.1 用户点击「刷新商店」即可获取新应用和新版本。

## 第一次发布

新建空的公开仓库 `JiyeHoo/nas-app-store`，把本目录的全部文件（包括隐藏的 `.github/`）复制到仓库根目录。确认当前目录是新仓库，再执行以下命令。

```bash
node scripts/build-index.mjs
git add --all
git commit -m "Initialize NAS App Relay App Store"
git branch -M main
git push -u origin main
```

`main` 须允许 GitHub Actions 提交生成的索引。使用 Fork 时，在控制台「存储与设置」填入 Fork 的 Raw `index.json` 地址。提交应用后可在 Actions 页确认索引更新，再刷新控制台。

## 上架应用

1. 把 Linux ARM64 或 x64 的单文件程序或 `.tar.gz` 上传到公开 GitHub Release。用 `shasum -a 256 <安装包>` 获取哈希。Relay 支持单件最多 384 MiB。
2. 参考 `apps/filebrowser/manifest.json` 创建 `apps/<应用 ID>/manifest.json`，填入制品 URL、架构、SHA-256、入口探针和启动参数。执行 `node scripts/build-index.mjs` 校验，然后提交清单。PR 会自动校验，合并到 `main` 后会自动生成 `index.json`。

### 应用图标和截图

- 上架必须提供一张图标，放在 `apps/<应用 ID>/icon.png` 或 `apps/<应用 ID>/icon.webp`，大小不超过 256 KiB。
- 截图选填，放在 `apps/<应用 ID>/screenshots/`，每个应用最多六张，每张不超过 2 MiB。文件名仅包含英文字母、数字、下划线或短横线，并以字母或数字开头。控制台按文件名排序，可用 `01-home.png`、`02-settings.webp` 指定顺序。
- 上传静态 PNG 或 WebP，单边不超过 4096 像素。在清单的 `screenshots` 数组里添加 `{ "src": "screenshots/01-home.png", "title": "首页" }` 即可指定标题。省略时由文件名生成标题。

把图片与清单放在同一个提交中。索引生成脚本会校验图片并记录路径、大小和 SHA-256。图标归属各上游项目。 [DeepSeek Harness 图标](https://github.com/deepseek-ai/deepseek-harness/blob/ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c/apps/web/public/icon-192.png) · [许可](apps/dsh/ICON-LICENSE) · [FileBrowser 图标](https://github.com/filebrowser/filebrowser/blob/v2.63.23/frontend/public/img/icons/android-chrome-192x192.png) · [许可](apps/filebrowser/ICON-LICENSE) · [EasyNVR 图标](https://github.com/EasyNVR/easynvr_app_old/blob/c71fbd68b9466b210e4293ab1c74ba3304a7b489/static/logo.png) · [许可](apps/camera-viewer/ICON-LICENSE) · [Project X 图标](https://github.com/XTLS/Xray-docs-next/blob/9c1e02f216d8ae9f59997d7cb31cf84a08a7ab40/docs/public/logo-light.svg)（已转为 PNG） · [许可](apps/xray-proxy/ICON-LICENSE)

`single-binary` 清单使用 `generic-process`，上游应监听 `127.0.0.1`，通过 `relay-gateway-session` 接入网关登录。归档包含普通文件和目录，软件可用 `{{HOME_DIR}}` 保存配置，用 `{{WORKSPACE_DIR}}` 访问用户选定的数据目录。应用进程以 Relay 的系统用户运行，配置商店时应选信任其维护者和制品的地址。

FileBrowser 示例使用官方最终发行版，关闭命令执行和外部软链接跟随。该上游项目已归档，适合用来验证清单和运行流程。 [发行版](https://github.com/filebrowser/filebrowser/releases/tag/v2.63.23) · [上游维护状态](https://github.com/filebrowser/filebrowser#about)
