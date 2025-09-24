const express= require('express');
const app = express();
const port =3075;
app.use(express.json());
/*es6 object destructuring - helps you to extract properties from an aboject and make it available as indepedent variable
Eg:
const obj={a:1,b:2,c:3}
const{c}=obj; //here we are extracting property c from the obj
console.log(c); //3 and  'c' is available as an independent variable
*/
console.log(require('mongodb')); // 'mongodb' has many properties in that we are going to use only the 'MongoClient' property which means destructing
const {MongoClient, ObjectId} = require('mongodb');
//Estrablishing the connection to database
//1st step : is to create a new instance for the Mongoclient
const client = new MongoClient('mongodb://127.0.0.1:27017');
let db;
//async-await---> are es7 features and they are used for managing async operations
async function configureDB(){
    try{
    // Trying to connect our applictaion to the Mongodb
    await client.connect(); //connect to mongodb software
    db=client.db('task-app-july25');//create a project database and that is the name of the db
    console.log('Connected to db');
    }catch(err){
        console.log('error connecting to db',err.message);
    }
}
configureDB();
/* types of errors -
Reference Error - when variable or fn  not found
syntax error - synatax is wrong
Type error - Assignment to const
Logical Error -wrong logic
Runtime Error - error during runtime of the code - can be handled via try & catch
*/
//How to create a record in DB
app.post('/tasks',async(req,res)=>{
    const body = req.body;
    try{
        const task = await db.collection('tasks').insertOne(body); //here task is the collection and the body is the document
        console.log(task); //{acknowledged: true, insertedId: new ObjectID('68cd0726083d01d4ed641ae1')}
        res.status(201).json({
            _id: task.insertedID,
            ...body //copying all the properties of body and adding it an dthis is the content of the body that will be shown in postman
        });
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wrong!!'});

    }
    
})
//List all tasks -  (instead of task in http use tasks as each request need to be unique here use the url : 'http://localhost:3033/tasks?status=completed' )
app.get('/tasks',async(req,res)=>{
    try{
    const tasks = await db.collection('tasks').find().toArray(); // we are going to the collection tasks and we are findling all the records and bringing them all in array
    //as this is the db find method amd not like the js find method
    res.json(tasks);

    }catch(err){
        res.status(500).json({error: 'Something went wrong!!!'});
 }
});
//List all tasks - with optional parameter that is using ?
// url in postman : http://localhost:3075/tasks?status=completed
app.get('/tasks',async(req,res)=>{
    try{
    const tasks = await db.collection('tasks').find({status: 'completed'}).toArray(); // we are going to the collection tasks and we are findling all the records and bringing them all in array
    //as this is the db find method amd not like the js find method
    res.json(tasks);

    }catch(err){
        //bugsnag
        res.status(500).json({error: 'Something went wrong!!!'});
 }
});
//Find one task
app.get('/tasks/:id',async (req,res)=>{
    //const id = req.params.id; or using destructing
    const{ id } = req.params; // since try block has operation that has possibility of hrowing error - best practise we dont add this line in try block
    try{
        const task= await db.collection('tasks').findOne({_id: new ObjectId(id)}); // here as we know he Id that we get from url is string and that of in the db is the object we are converting the id from url to object type and compare them and findOne is the inbuilt fn using db and which very adv using db as it has many inbuilt fn
        // in js the above line is - tasks.find(ele => ele._id == id)
        console.log(task);
        if(!task){
        return res.status(404).json({}); // without the return mentioned here it will work but warning will come i.e without return keyword we will get res.json from this line and same res.json from the enxt line , so here we need to use the 'return' keyword
    }
        res.json(task);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wrong'});
    }
});
app.delete('/tasks/:id',async (req,res)=>{
    const {id}=req.params;
    try{ 
        const task = await db.collection('tasks').deleteOne({_id: new ObjectId(id)}); // Here await is the important part in async method ur interview question
        res.json(task);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Something went wrong!!!"});
    }
});

app.put('/tasks/:id',async (req,res)=>{
    const{ id}= req.params; // or const id = req.params.id
    const{body} = req; // or const body = req.body;
    try{
        const task = await db.collection('tasks').updateOne({_id: new ObjectId(id)},{ $set : body}); // $set is the operator to update the body    }
        res.json(task); 
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Something went wrong!!!'});
    }
});

app.listen(port,()=>{
    console.log(`Server running in ${port}`);
})