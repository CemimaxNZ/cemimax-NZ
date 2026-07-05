# Vercel 部署说明

## 1. 上传代码

先把这个项目上传到 GitHub。

## 2. 在 Vercel 新建项目

1. 登录 Vercel
2. 点击 `Add New...`
3. 选择 `Project`
4. 导入这个 GitHub 仓库

Vercel 一般会自动识别这是一个 `Next.js` 项目。

## 3. 在 Vercel 填环境变量

在项目的 `Settings` -> `Environment Variables` 里添加：

```env
NEXT_PUBLIC_SITE_URL=https://你的-vercel-域名.vercel.app
NEXT_PUBLIC_SANITY_PROJECT_ID=gbnlwmy0
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-07-03
NEXT_PUBLIC_SANITY_STUDIO_TITLE=Cemimax Content Studio
```

注意：

- `SANITY_API_WRITE_TOKEN` 不需要放到 Vercel，除非你要在线上运行写入 Sanity 的操作
- 如果以后绑定正式域名，例如 `https://cemimax.co.nz`，记得把 `NEXT_PUBLIC_SITE_URL` 改成正式域名

## 4. 部署

填完环境变量后点击部署。

部署成功后，你会得到一个 Vercel 链接，例如：

`https://your-project.vercel.app`

## 5. 让线上 Sanity Studio 可用

如果你希望线上 `/studio` 也能正常打开，需要去 Sanity 后台加 CORS 域名。

在 Sanity 项目设置里把这些域名加入 CORS：

- `http://localhost:3000`
- `https://你的-vercel-域名.vercel.app`
- 正式域名（如果有）

## 6. 完成后检查

部署后检查这几个页面：

- `/`
- `/products`
- `/contact`
- `/studio`

如果前台正常、`/studio` 也能打开，就说明 Vercel 部署完成了。
