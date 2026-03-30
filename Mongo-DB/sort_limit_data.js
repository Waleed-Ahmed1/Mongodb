db.collection.find().limit(3) // Apply limit : show first 3 documents

db.collection.find().skip(2) // Skip First 2 documents and then all show

db.collection.find().sort( {price:1} ) // price is a document data so i set 1 so its means set document at Assending Order( price:10,price:12,price:20)

db.collection.find().sort( {price:-1} ) // price is a document data so i set -1 so its means set document at Dessending Order( price:20,price:12,price:10)



// MAKE THIS TYPE OF QUERIES IN COMPLEX USE
db.crud.find().skip(0).limit(4).sort({quantity:1})
// Explanation : -find show all documents so -skip 0 (do nothing) and -limit 4 (shows first 4 documents) and -sort in quantity (1 means set assending order in quantity)