let fs = require("fs")

function nytDataSaet(n,nx){
    let file = fs.readFileSync("baltimore-crime.csv", "utf-8")
    let split = file.split("\n")
    let stringable = split.slice(n, nx)
    return stringable.toString()
}
fs.writeFileSync("opg1.csv", nytDataSaet(0,100))