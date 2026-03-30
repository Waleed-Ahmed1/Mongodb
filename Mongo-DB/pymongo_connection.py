from pymongo import MongoClient


try:
    uri = "mongodb://localhost:27017"
    client = MongoClient(uri)
    print(client)

    database = client["makingapp"]
    collection = database["datafirst"]
    print(collection)

    insert = collection.insert_one({
        "Waleed Ahmed" : 550
    })

except Exception as e:
    print("Error !",e)





# lis = ['a','b','b','a','c','a','e','w']

# dic = dict()

# for i in lis:
#     if i in dic:
#         dic[i] = dic[i] + 1
#     else:
#         dic[i] = 1

# print(dic)
