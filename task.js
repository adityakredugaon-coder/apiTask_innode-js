const exp=require("express");
const app=exp();
app.use(exp.json());

// Q.1 add new Student using post method /////////////////

const students=[
    {
        "id":1,
        "name":"Aditya",
        "age":18,
        "city":"Marhourah"

    },
    {
        "id":2,
        "name":"roushan",
        "age":20,
        "city":"Amnour"

    }
];

app.post("/addNewStudent",(req,res)=>{
    const newStudent=req.body;
    students.push(newStudent);
    res.status(201).json({
        Message:"Add new Student Successfully ......",
        newStudent:newStudent
    });
});

//Q.2 Fetch All record using get method //////////////////////

app.get("/students",(req,res)=>{
    res.status(200).json(students);
})

// Q.3 Fetch student data by id using get method

app.get("/student/:id",(req,res)=>{
    const id=Number(req.params.id);
    const student=students.find((student)=> student.id===id);
    res.json(student);
});

// Q.4 delete students data by id using delete method ///////////////

app.delete("/deletedata/:id",(req,res)=>{
    const {id}=req.params;
    const studentIndex=students.findIndex(s=>s.id===parseInt(id));
    students.splice(studentIndex,1);
   return res.json({
        Message:"Student data deleted successfully ............."
    })
})

// Q.5 Search data by name using get method //////////////////
app.get("/searchdata/:name",(req,res)=>{
    const {name}=req.params;
    const student=students.find((student)=>student.name===name);
    res.json(student);
});

// Q.6 Count All students using get method ////////////////////////////

app.get("/countStudent",(req,res)=>{
    const totalStudent=students.length;
    res.json({
        TotalStudents:totalStudent
    });
})

// Q.7 marge two arrays into a single array ///////////////////////

const students2=[
    {
        name:"Ankit kumar",
        age:20
    },
    {
        name:"guddu kumar",
        age:23
    },
    {
        name:"suman kumar",
        age:22
    }
]

app.post("/margeArray",(req,res)=>{
    const {students,students2}=req.body;
    const margeStudent=[...students,...students2];
    res.json(margeStudent);
})

app.listen(1000,()=>{
    console.log("Server Runnig on Port number 1000 ..............");
})











