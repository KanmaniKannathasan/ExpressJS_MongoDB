const express= require('express');
const app = express();
const port = 3033;
app.use(express.json());

const {MongoClient,ObjectId} =require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017');
let db;

async function configureDB(){
    try{
    await client.connect();
    db= client.db('task-practise');
    console.log('Db is connected');
    }catch(err){
        console.log('error connecting to the db',err.message);
    }
}
configureDB();

app.post('/task',async(req,res)=>{
    const{body}=req;
    try{
    const task = await db.collection('tasks').insertOne(body);
    console.log(task);
    res.status(201).json({
        _id: task.insertedID,
        ...body
    });
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wrong!!!'});

    }
});
app.get('/task',async(req,res)=>{
    try{
        const task = await db.collection('tasks').find().toArray();
        res.status(200).json(task);

    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wrong!!!'});
    }});
app.delete('/task/:id',async(req,res)=>{
    const {id}= req.params;
    try{
        const task = await db.collection('tasks').deleteOne({_id : new ObjectId(id)});
        res.status(200).json(task);   

    }catch(err){
        console.log(err);
        res.status(500).json('Something went wrong!!!');
    }
})
app.get('/task/:id',async(req,res)=>{
    const{id}=req.params;
    try{
        const task = await db.collection('tasks').findOne({_id: new ObjectId(id)});
        console.log(task);
        if(!task){
            return res.status(404).json({});
        }
        res.json(task);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wromg!!!'});
    }
})
app.put('/task/:id', async(req,res)=>{
    const{id}= req.params;
    const{body}=req;
    try{
        const task = await db.collection('tasks').updateOne({_id: new ObjectId(id)},{$set: body});
        res.status(200).json(task);

    }catch(err){
        res.status(500).json({error: 'Something went wrong!!!'});

    }
})
app.get('/tasks',async(req,res)=>{
    try{
        const task = await db.collection('tasks').find({status: 'completed'}).toArray();
        res.json(task);
    }catch(err){
        res.status(500).json({error: 'Something went wrong!!'});
}});
app.listen(port,()=>{
    console.log(`Server is running in ${port}`);
})