db.collection.find() // Fatch all data in this collection

db.collection.find({"Name":"Waleed"}) // selector query , find the data that name is waleed

db.crud.find({Name : { $in: ["Waleed Ahmed","Ali Ahmed"] }})  // use in operator

db.crud.find({ $or: [{Name:"Ali Ahmed"},{Class:14}]}) // use or operator
// In this or , give two or more condition sif anyone is correct so show documnets

db.crud.find({ Name:"Waleed Ahmed",Class:11 }) // use like and operator chcek both conditionsa are true then give the document
db.crud.findOne({ Name:"Waleed Ahmed",Class:11 })  // GIVE ONLY ONE DOCUMENT (findOne)