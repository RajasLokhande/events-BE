const { MongoClient, ObjectId } = require("mongodb");

const url = process.env.MONGO_URL;

let getCollection = ()=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collection = db.collection("events");
    return {client,collection};
}

let addBooking = (data,res) =>{
    let {client,collection} = getCollection();
    collection.insertOne(data)
    .then((result)=>{res.send(result)})
    .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
}

let getAllBooking = (res)=>{
    let client = new MongoClient(url);
    client.connect()
    .then(() => {
            let db = client.db("project1");
            let collection = db.collection("events");
            return collection.find().toArray();
        })
        .then((result) => {
            res.send(result);
        })
        .catch((err) => {
            res.status(500).send(err);
        })
        .finally(() => {
            client.close();
        });
}

let updateBooking=(id,data,res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collection = db.collection("events");
    collection.updateOne({_id : new ObjectId(id)},{$set:data})
    .then((result)=>{res.send(result)})
    .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
}

let deleteBooking = (id,res) =>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collection = db.collection("events");
    collection.deleteOne({_id : new ObjectId(id)})
    .then((result)=>{res.send(result)})
    .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
}

module.exports = { addBooking , getAllBooking, updateBooking, deleteBooking};
