# 如何把本项目上传到 GitHub

按下面步骤在自己电脑上操作即可。若未安装 Git，请先安装：[Git 官网](https://git-scm.com/)。

---

## 第一步：在 GitHub 上新建仓库

1. 登录 [GitHub](https://github.com)。
2. 右上角 **「+」→「New repository」**。
3. 填写：
   - **Repository name**：例如 `weixin-shoukuan`（或任意英文名）。
   - **Public** 或 **Private** 自选。
   - **不要**勾选 “Add a README” / “Add .gitignore”（本地已有）。
4. 点 **「Create repository」**。
5. 创建完成后，记下仓库地址，例如：
   - HTTPS：`https://github.com/你的用户名/weixin-shoukuan.git`
   - SSH：`git@github.com:你的用户名/weixin-shoukuan.git`

---

## 第二步：在本地项目里初始化 Git 并提交

在 **PowerShell** 或 **命令提示符** 中，进入项目目录后执行：

```powershell
cd d:\Project\weixin

git init
git add .
git commit -m "初始提交：微信收款统计系统"
```

说明：

- `git init`：把当前文件夹变成 Git 仓库。
- `git add .`：把所有文件加入暂存区（`.gitignore` 会排除 `node_modules`、`wechat.js` 等）。
- `git commit`：做第一次提交。

---

## 第三步：关联远程仓库并推送

把下面命令里的 **「你的用户名/weixin-shoukuan」** 换成你在第一步创建的仓库地址：

```powershell
git remote add origin https://github.com/你的用户名/weixin-shoukuan.git
git branch -M main
git push -u origin main
```

- 若 GitHub 上默认分支是 **master**，最后两行改为：
  ```powershell
  git branch -M master
  git push -u origin master
  ```

- 第一次 `git push` 可能会要求登录 GitHub（浏览器弹窗或命令行输入用户名/密码）。若使用 HTTPS，建议在 GitHub 设置里用 **Personal Access Token** 代替密码。

---

## 常见问题

| 情况 | 处理 |
|------|------|
| 提示「git 不是内部或外部命令」 | 先安装 [Git for Windows](https://git-scm.com/)，安装时勾选「Add to PATH」，再重新打开终端。 |
| 推送时要求登录 | 按提示在浏览器登录 GitHub，或使用 Personal Access Token。 |
| 远程已有 README 等文件，推送被拒 | 先执行：`git pull origin main --allow-unrelated-histories`，解决冲突后再 `git push`。 |

---

## 小结（复制用）

```powershell
cd d:\Project\weixin
git init
git add .
git commit -m "初始提交：微信收款统计系统"
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main
```

把 **你的用户名** 和 **仓库名** 换成你自己的即可。
