var express=require("express")
var bodyparser=require("body-parser")
var mongoose=require("mongoose")

const app=express()

app.use(bodyparser.json())
app.use(express.static('public'))
app.use(bodyparser.urlencoded({
    extended:true
}))


// mogodb connection

mongoose.connect('mongodb://localhost:27017/database')
var db=mongoose.connection
db.on('error',()=> console.log("error in connecting to database"))
db.once('open',()=>console.log("connected to database"))

// form data

app.post("/sign up",(req,res) =>{
    var name=req.body.name
    var age =req.body.age
    var email=req.body.email
    var phno=req.body.phno
    var gender=req.body.gender
    var password=req.body.password


    var data={
        "name":name,
        "age":age,
        "email":email,
        "phno":phno,
        "gender":gender,
        "password":password,
    }

    db.collection('users').insertOne(data,(err,collection) =>{
        if(err){
            throw err;
        }
        console.log("record inserted succesfully")
    })
    return res.redirect('signup_successful.html')
})

app.get("/",(req,res) =>{
    res.set({
        "allow-acces-allow-origin":'*'
    })

    return res.redirect('index.html')
}).listen(3000);

console.log("listening on port 3000")