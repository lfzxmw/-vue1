import XMLHttpRequest from "xmlhttprequest"

function sendAJAX(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.responseType = "json";
    xhr.open("GET", url, true);   // 必须加 true！
    xhr.send();

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.responseText);        // 正确写法
        // 如果想直接得到对象：resolve(JSON.parse(xhr.responseText))
      } else {
        reject(xhr.status);
      }
    };

    xhr.onerror = () => reject("网络错误");
  });
}

sendAJAX("http://localhost:3000/api/user")
  .then(res => {
    const data = JSON.parse(res);
    console.log(data.result.text);
  })
  .catch(err => console.log("失败：", err));