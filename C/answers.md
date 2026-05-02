# Task C：Xero Accounting API 情景题

参考文档：[Xero Accounting API Overview](https://developer.xero.com/documentation/api/accounting/overview)

## C1. 在检查发票之前，如何证明与 Xero API 的连接是「可用」的？

1. **OAuth 与令牌**：确认授权流程完成，`access_token` 未过期；必要时用 `refresh_token` 刷新，并确认 `tenantId`（组织）已正确解析。
2. **轻量健康检查**：在拉发票前先调用低开销且能反映鉴权与租户的接口，例如：
   - `GET https://api.xero.com/connections`（或你们封装后的等价路径），确认返回 200 且包含预期租户；
   - 或 `GET /Organisation`（组织详情），验证租户上下文与权限正常。
3. **环境与配置**：核对 Base URL、API 版本前缀、`Authorization: Bearer <token>`、`xero-tenant-id` 请求头等与官方文档一致。

## C2. 若 `/connections` 正常，但 `GET /Invoices` 失败，应排查什么？

- **租户头**：发票属于租户数据；是否对请求携带了正确的 `xero-tenant-id`，且该租户在 connections 列表中仍有效。
- **权限（scope）**：创建应用时是否包含读取发票所需 scope（如 `accounting.transactions` 等）；scope 不足会导致 403。
- **URL 与版本**：路径是否误用（例如大小写、是否走 Accounting API 的正确 host 与版本）。
- **具体状态码**：401/403 偏鉴权与权限；404 偏 URL；429 为限流；5xx 为 Xero 侧或网络问题。结合响应体中的错误详情排查。

## C3. 若要「检查发票列表」，应调用哪个端点？

在 Accounting API 下使用 **Invoices** 资源，例如：

- `GET https://api.xero.com/api.xro/2.0/Invoices`  
  可通过查询参数筛选（如按状态、修改时间分页等），以核对能否正常列出发票。

（具体查询参数以实现为准，见官方 Invoices 文档。）

## C4. 如何检查「某一张」特定发票？

- 若已知 **InvoiceID（GUID）**：  
  `GET .../Invoices/{InvoiceID}`  
  一次请求即可拿到该张发票详情。
- 若只有 **发票编号** 等业务键：可先 `GET .../Invoices` 并用 `where` 等过滤条件按 `InvoiceNumber` 查询，或分页查找直至匹配。

## C5. 若发票接口返回 429，后端应如何处理？

1. **尊重限流**：不要立即高频重试；解析响应中的 `Retry-After`（若有），或采用指数退避（exponential backoff）与抖动（jitter）。
2. **队列与合并**：将写操作或批量同步放入队列，串行或限并发调用 Xero，避免突刺打满配额。
3. **可观测性**：记录 429 次数、重试间隔与租户维度，便于调大间隔或联系 Xero 调整限流策略（若适用）。
4. **对用户/调用方**：返回明确「暂时不可用，请稍后重试」类信息，避免无限重试导致封禁或雪崩。
