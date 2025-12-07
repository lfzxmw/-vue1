import fs from "fs"
const readFile = (path)=>{
  return new Promise((resolve,reject)=>{
    fs.readFile(path,(err,data)=>{
      if(err) reject(err)
      resolve(data)
    })
  })
}

readFile("./2.txt").then(res=>{
  console.log(res.toString())
}).catch(err=>{
  console.log(err)
})