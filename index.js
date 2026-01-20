import express from 'express'
import path from 'path'
import { MongoClient } from 'mongodb'
import { ObjectId } from 'mongodb'
import connection from './db/connection.js'

// const dbUrl = "mongodb://localhost:27017"
// const dbName = "node-project"
// const collectionName = "to-do"
// const client = new MongoClient(dbUrl)

// const connection = async()=>{
//     const connect = await client.connect()
//     return await connect.db(dbName)
// }


const app = express()

const publicPath = path.resolve('public') 
app.use(express.static(publicPath))
app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs')


app.get("/",(req, res)=>{
    res.render("home")
})
app.get("/add-task",(req, res)=>{
    res.render("add")
})


app.post("/add-task", async(req, res)=>{
    const collection = await connection()
    const result = collection.insertOne(req.body)
    res.redirect("/list-task")
})


// app.get("/list-task",async(req, res)=>{
//     const collection =await connection()
//     let tasks  = await collection.find().toArray()
//     console.log(tasks);
    
//     res.render("list", {tasks})
// })

// app.get("/list-task", async (req, res) => {
//     const limit = 1;
//     console.log(req.query);
    
//     const lastId = req.query.lastId;

//     const collection = await connection();

//     const query = lastId
//         ? { _id: { $gt: new ObjectId(lastId) } }
//         : {};

//     const tasks = await collection
//         .find(query)
//         .sort({ _id: 1 })
//         .limit(limit)
//         .toArray();

//     const nextCursor =
//         tasks.length === limit ? tasks[tasks.length - 1]._id : null;

//     res.render("list", { tasks, nextCursor });
// });

app.get("/list-task", async(req, res)=>{
    const page = parseInt(req.query.page) || 1
    const limit = 3
    const skip = (page -1) * limit

    const collection = await connection()

    const total = await collection.countDocuments()
    
    const tasks = await collection.find().skip(skip).limit(limit).toArray()

    res.render("list", {tasks, 
        totalPages : Math.ceil(total / limit),
        currentPage : page
    })
    
})


app.get("/delete-task/:id", async(req, res)=>{
    const id = req.params.id
    const collection = await connection()
    const result = collection.findOneAndDelete({
        _id : new ObjectId(req.params.id)
    })
    if(result){
        res.redirect("/list-task")
    }
    
})

app.post("/delete-selected-tasks", async(req, res)=>{
    const collection = await connection()
    const objId = req.body.selectedTasks.map((id)=> new ObjectId(id))
    const result = collection.deleteMany({_id:{$in:objId}})

    if(result){
        res.redirect("/list-task")
    }else{
        res.send("Something went Wrong! ")
    }
    

})


app.get("/update-task/:id",async(req, res)=>{
    const id = req.params.id
    const collection = await connection()
    let task =await collection.findOne({_id : new ObjectId(id)})
    
    res.render("update", {task})
})

app.post("/update-task/:id", async(req, res)=>{
    const id = req.params.id
    const collection = await connection()
    const result = collection.findOneAndUpdate({
        _id: new ObjectId(id)},
        {$set: req.body},
        {}
    )
    if(result){
        res.redirect("/list-task")
    }else{
        res.send("Something went Wrong!")
    }
})

app.listen(3200)