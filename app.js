const http = require('http')
const fs = require('fs')

const app = http.createServer((req,res)=>{
    res.end('Hello....')
})

fs.writeFileSync('harshkiFile.text','This is first line of file....')

const fileData = fs.readFileSync('harshkiFile.text', 'utf-8')
console.log("fileData -->>><",fileData)


fs.appendFileSync('harshkiFile.text',"\n *******This is second line .......")

const dataAfterAppend = fs.readFileSync('harshkiFile.text', 'utf-8')
console.log(dataAfterAppend)



try {
    fs.unlinkSync('harshkiFile.text')
    console.log('file deleted')
} catch (error) {
    console.log(error,"error")
    
}

app.listen(7000,()=>{
    console.log('server running')

})

//http://localhost:7000