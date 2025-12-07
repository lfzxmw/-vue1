import fs from "fs"

// fs.readFile("./2.txt",(err,data)=>{
//   if(err) throw err
//   console.log(data.toString())
// })

let p = new Promise((resolve,reject)=>{
  fs.readFile("./2.txt",(err,data)=>{
    if(err) reject(err)
    resolve(data)
  })
})
p.then(res=>{
  console.log(res.toString())
}).catch(err=>{
  console.log(err)
})