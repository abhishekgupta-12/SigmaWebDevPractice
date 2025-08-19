
use('curdDB');
//Create
/*db.createCollection("Courses")
db.Courses.insertOne({
  name:"Abhishek Web development",
  price:5000,
  assignment:10,
  project:5
})

db.Courses.insertMany([
  {
    "name": "Abhishek Web Development",
    "price": 5000,
    "assignment": 10,
    "project": 5
  },
  {
    "name": "Full-Stack MERN Bootcamp",
    "price": 0,
    "assignment": 12,
    "project": 6
  },
  {
    "name": "Data Science with Python",
    "price": 7000,
    "assignment": 15,
    "project": 8
  },
  {
    "name": "React Native Mobile Development",
    "price": 6000,
    "assignment": 8,
    "project": 4
  },
  {
    "name": "Node.js API Development",
    "price": 5500,
    "assignment": 10,
    "project": 5
  }
]
)
//find 
let a=db.Courses.find({price:0})
console.log(a)*/

//Update
//db.Courses.updateOne({price:0},{$set:{price:10}})

//db.Courses.updateMany({price:10},{$set:{price:1000  }})

//db.Courses.deleteOne({price:50})
db.Courses.deleteMany({price:5000})