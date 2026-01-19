import express from 'express'
import path from 'path'
const app = express()

const publicPath = path.resolve('public') 
app.use(express.static(publicPath))
app.use(express.urlencoded({extended:false}))
app.set('view engine', 'ejs')
app.get("/",(req, res)=>{
    res.render("home")
})
app.get("/add-task",(req, res)=>{
    res.render("add")
})


app.post("/add-task",(req, res)=>{
    console.log(req.body);
    
    res.render("add")
})


app.get("/list-task",(req, res)=>{
    res.render("list")
})


app.get("/update-task",(req, res)=>{
    const task = {
        'id':1,
        'title':'First Task',
        'description':'This is the my first Task',
        'due-date':"2026-01-21",
        'preority':'low'

    }
    res.render("update", {task})
})

app.listen(3200)