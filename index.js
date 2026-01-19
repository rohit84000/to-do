import express from 'express'
import path from 'path'
import { MongoClient } from 'mongodb'
import { ObjectId } from 'mongodb'

const dbUrl = "mongodb://localhost:27017"
const dbName = "node-project"
const collectionName = "to-do"
const client = new MongoClient(dbUrl)

const connection = async()=>{
    const connect = await client.connect()
    return await connect.db(dbName)
}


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


app.post("/add-task", async(req, res)=>{
    const db = await connection()
    const collection = db.collection(collectionName)
    const result = collection.insertOne(req.body)
    res.redirect("/")
})


app.get("/list-task",async(req, res)=>{
    const db = await connection()
    const collection = db.collection(collectionName)
    let tasks  = await collection.find().toArray()
    console.log(tasks);
    
    res.render("list", {tasks})
})

app.get("/delete-task/:id", async(req, res)=>{
    const id = req.params.id
    const db = await connection()
    const collection = db.collection(collectionName)
    const result = collection.findOneAndDelete({
        _id : new ObjectId(req.params.id)
    })
    if(result){
        res.redirect("/")
    }
    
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