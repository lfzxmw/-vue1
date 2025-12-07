// server.js   （Node.js + Express 完整跨域接口）

import express from "express";
import cors from "cors"
const app = express();

// ================== 方式1：最简单粗暴，全站允许所有跨域（推荐新手）==================
app.use(cors());   // 一行代码搞定所有跨域！

// 如果你不想装 cors 包，也可以用下面原生写法（方式2）
// app.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*");        // 允许所有域名
//   res.header("Access-Control-Allow-Headers", "Content-Type,Token"); 
//   res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
//   if (req.method === "OPTIONS") res.sendStatus(200);    // OPTIONS 预检直接返回
//   else next();
// });

// ================== 中间件：解析 JSON 和表单数据 ==================
app.use(express.json());                     // 解析 application/json
app.use(express.urlencoded({ extended: true })); // 解析表单

// ================== 示例接口 ==================

// GET 请求
app.get("/api/user", (req, res) => {
  res.json({
    code: 0,
    message: "获取用户成功",
    data: [
      { id: 1, name: "张三", avatar: "https://xxx.com/1.jpg", lastLoginTime: "2023-08-01 10:00:00" ,lastLoginIp:"192.168.1.1"},
      { id: 2, name: "李四", avatar: "https://xxx.com/2.jpg", lastLoginTime: "2023-08-02 12:00:00" ,lastLoginIp:"192.168.1.2"},
      { id: 3, name: "王五", avatar: "https://xxx.com/3.jpg", lastLoginTime: "2023-08-03 14:00:00" ,lastLoginIp:"192.168.1.3"},
      { id: 4, name: "赵六", avatar: "https://xxx.com/4.jpg", lastLoginTime: "2023-08-04 09:00:00" ,lastLoginIp:"192.168.1.4"},
      { id: 5, name: "王二", avatar: "https://xxx.com/5.jpg", lastLoginTime: "2023-08-05 16:00:00" ,lastLoginIp:"192.168.1.5"},
     ]
  });
});

// POST 登录接口
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "123456") {
    res.json({
      code: 0,
      message: "登录成功",
      token: "fake-jwt-token-1234567890"
    });
  } else {
    res.status(401).json({
      code: 1,
      message: "用户名或密码错误"
    });
  }
});

// 带参数的 GET
app.get("/api/goods/:id", (req, res) => {
  const id = req.params.id;
  res.json({
    code: 0,
    data: { id, name: "苹果手机", price: 8999 }
  });
});

// ================== 启动服务器 ==================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
  console.log(`前端可以随便跨域访问了！去试试吧`);
});