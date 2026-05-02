# Coding Interview Assessment — 提交说明

本仓库按题目要求分为 `A/`、`B/`、`C/`、`frontend/` 四个目录。

## 如何运行

### Task A（Python）

```bash
cd A
python3 solution.py < sample_input.txt   # 或手动 stdin
```

示例 stdin：

```
4
1 4
2 5
3 6
4 7
```

期望输出：

```
0
2
0
4
```

### Task B（Python）

```bash
cd B
python3 solution.py
```

按题目格式输入 `t` 与每行 `n` 即可。

### Task C

阅读 `C/answers.md`（中文书面作答）。

### Frontend（React + TypeScript + Vite）

```bash
cd frontend
npm install
npm run dev
```

若本机 `npm install` 报 cacache `ENOENT`，多为 npm 缓存损坏，可换临时缓存重试：

```bash
NPM_CONFIG_CACHE=/tmp/npm-cache-clean npm install
```

浏览器打开终端提示的本地地址（一般为 `http://localhost:5173`）。

- **生产构建**：`npm run build`，再用 `npm run preview` 预览。
- **单元测试**：`npm run test`。

## 假设与说明

- **A**：波形为 `x, -x, x, -x, …` 共 `n` 项；总和在 `n` 为偶数时为 `0`，奇数时为 `x`。
- **B**：A 型 4 单元、B 型 6 单元，船数为非负整数解中 `a+b` 的最小值与最大值；`n` 为奇数时无解（输出 `-1`）。推导：令 `k=a+b`，则 `a=(6k-n)/2`，`b=(n-4k)/2`，需 `n/6 ≤ k ≤ n/4`（取整后区间为 `[(n+5)//6, n//4]`）。
- **Frontend**：商品与价格数据来自 `frontend/public/mock/product.json`；`GET` 商品与「加入购物车」为 `src/api/client.ts` 中的模拟延迟请求。在 URL 增加 `?apiError=1` 可模拟商品详情接口失败以验证错误态与重试。

## GitHub 提交

在 GitHub 新建仓库后，将本目录推送到远程，在作业中粘贴仓库链接即可。

```bash
git init
git add .
git commit -m "Add assessment solutions A/B/C and PDP frontend"
git branch -M main
git remote add origin <你的仓库 URL>
git push -u origin main
```
