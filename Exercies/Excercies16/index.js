const express = require('express')
const mongoose = require('mongoose');
const Employee = require("./model/Employee.js")
mongoose.connect('mongodb://localhost:27017/company');
const app = express()
const port = 3000
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index', { foo: 'FOO' });
})

const getRandom = (arr) => {
    let rno = Math.floor(Math.random() * (arr.length - 1))
    return arr[rno]
}   
app.get('/genrater', async (req, res) => {

    await Employee.deleteMany({});
    let RandomName = ['Abhishek', 'Amol', 'Rohan', 'shohan']
    let RandomCity = ['Patna', 'Surat', 'Siwan', 'Rajkot']
    let RandomLanguage = ['pyhton', 'java', 'js', 'c++']
    for (let index = 0; index < 10; index++) {
        let e = await Employee.create({
            name: getRandom(RandomName),
            salary: Math.random() * 20000,
            language: getRandom(RandomLanguage),
            city: getRandom(RandomCity),
            isManager: (Math.random() > 0.5  ? true : false),
        })
        console.log(e)
    }
    res.render('index', { foo: 'FOO' });
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})