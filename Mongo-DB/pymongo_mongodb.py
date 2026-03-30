import pymongo
from pymongo import MongoClient

try:
    # Making Connection
    uri = "mongodb://localhost:27017"
    client = MongoClient(uri)

    database = client["video"]
    collection = database["crud"]
    # Inseting data
    insert = collection.insert_one({
        "Name":"Hassan"
    })
    print(insert)

    document_list = [
   { "<field name>" : "<value>" },
   { "<field name>" : "<value>" }
    ]
    result = collection.insert_many(document_list)
    print(result.acknowledged)

    print("Cpnnection Established")
    # Connection Closed
    client.close()

except Exception as e:
    raise Exception(
        "The following error occurred: ", e)

