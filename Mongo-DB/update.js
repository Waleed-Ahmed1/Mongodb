db.collection.updateOne() // Modifies a single document.
db.collection.updateMany() // Modifies all documents that match.
db.collection.replaceOne() // Replaces a single document entirely.



db.collection.updateOne(
    {Name:"Waleed Ahmed"}, // Filter: find the document with this name
    {
        $set: {Class:45}   // Update: set the Class to 45
    }
)
// db.collection.updateOne( <filter>, <update> )



db.crud.updateMany(
    {Name: "Shayan Ahmed"}, // Filter Chcek document in this name in collection 
    { 
        $set: {Class: 567,Marks: 1098} //set use for update and make a new data or updata easily
    }
)

db.crud.replaceOne( 
    {id:234}, // Filter to check(find) the document
    {
        Name:'Waleed Ahmed',Class:8  // replace delete the whole document and add  new data in document that you add
    }
)



