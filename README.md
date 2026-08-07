# 单题调查（EdgeOne Makers）

一个可以真实提交并读取结果的单题调查页面：

- 前端：`index.html`、`survey-demo.html`
- 读取结果：`GET /api/stats`
- 提交投票：`POST /api/vote`
- 持久化：EdgeOne Makers Blob（命名空间 `survey-votes`）
- 防重复：同一浏览器生成匿名 `voterId`，服务端按该标识只记录一次

## 在 EdgeOne Makers 部署

1. 创建项目并选择“导入 Git 仓库”。
2. 选择本仓库，保持框架预设为“其他/静态 HTML”。
3. 无需填写构建命令；输出目录使用仓库根目录。
4. 点击部署。首次调用 `/api/stats` 或 `/api/vote` 时会自动创建 Blob 命名空间。

部署完成后，网站首页会自动进入调查页。投票提交后，页面立即重新读取并展示 EdgeOne Blob 中的真实统计结果。

## 数据结构

每个匿名用户对应一个 Blob 对象：

```text
votes/<voterId>.json
```

内容示例：

```json
{
  "choice": "A",
  "createdAt": "2026-08-07T00:00:00.000Z"
}
```
