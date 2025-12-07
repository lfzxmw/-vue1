// 1. 引入核心模块
import util from "util"
import fs from "fs"

// 2. 把回调风格的 fs.readFile 变成 Promise 版本（这就是神技！）
const mineReadFile = util.promisify(fs.readFile);

// 3. 使用（超爽的 Promise 写法）
mineReadFile("./2.txt")
  .then((value) => {
    // value 是 Buffer 对象，打印前转成字符串
    console.log(value.toString());
  })
  .catch((err) => {
    console.log("读取失败：", err);
  });