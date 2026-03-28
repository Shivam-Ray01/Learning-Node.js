// console.log("Hii Shivam");
// let chat = "kaisa hai bhai";
// let reply = " \nMast hu bhai";
// console.log(chat + reply + " \nFinally tune kar hii diya");
    
// const fs = require("fs");
// fs.writeFile("Learning" , "My Name is Shivam, currently i am learning javaScript", function(err){
//     if(err){
//         console.error("err")
//     }else {
//         console.log("Working")
//     }
//     fs.appendFile("Learning", " so lets see how much time it takes to learn.", function (err){
//         if (err){
//             console.error("Err")
//         }else {
//             console.log("Appended")
//         }
//       });
// fs.readFile("./Learning", "utf8" , (err, data) => {
//     if(err){
//         console.error(err)
//     }else{
//         console.log("Content")
//     }
//     console.log(data);
// });
// });

// fs.rm("./copy", {recursive: true}, function(err){
//     if(err){
//         console.error(err)
//     }else {                             // // TO REMOVE A WHOLE FOLDER OR DIRECTORY WE NEED TO USE THE RECURSIVE FUN() BOOLEAN
//         console.log("Worked")
//     }
// });

// fs.mkdir("newfolder",{ recursive: true },   (err) => {
//     if(err){
//         console.error(err)
//     }else{
//         console.log("Done")
//     }
// });

// fs.rm("newfolder",{recursive: true}, (err) => {
//     if (err){
//         console.error(err)
//     }else{
//         console.log("deleted")
//     }
// });

// console.log("Learning Servers");

// const http = require('http');
// const server = http.createServer((req, res) => {
//      res.end("Server is created");
// })
//    server.listen(3000);


                                     // LETS CREATE A HTTP SERVER //

// const http = require ('http');
// const server = http.createServer((req , res) => {
//    res.end("Server is Created");
// });

//  server.listen(3000);
//  console.log("Working");

                     
                                          // EXPRESS STARTS FROM HERE //                  



// const express = require('express');
// const app = express();

// app.use((req, res, next)=>{
//     console.log("This is what we call Middleware");
//     next()
// });

// app.use(express.json());
// app.use(express.urlencoded({extended: true }));

// app.get('/', (req, res) => {
//   res.send('Hello World')
// });

// app.get('/profile', (req, res,next) => {
//     return next(new Error("Something is really wrong"));
// });

// app.use ((err, req, res, next)=>{
//         console.error(err.stack)
//       res.status(500).send("You Hit Something Wrong");
// });

// app.listen(3000, () => {
//   console.log("Go to Chrome and search localhost:3000");
// });

//-----------------------------------------------------------------------------------------------------------------------------------------------

                                // LETS START PRACTICING // 


const express = require ('express');
const app = express();
const path = require('path');
const fs = require('fs');
const { log } = require('console');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname , 'public')));
app.set('view engine', 'ejs'); 

app.get('/', (req , res) => {
    fs.readdir(`./files`, (err, files) => {
        res.render("index", {files: files});         
     })
});

app.get('/files/:filename', (req , res) => {
          fs.readFile(`./files/${req.params.filename}`,"utf-8", (err, filedata) =>{
            res.render('show', {filename: req.params.filename, filedata: filedata });
          });
});

app.get('/edit/:filename', (req , res) => {
         res.render('edit', {filename: req.params.filename} )
});

app.post('/edit', (req , res) => {
     fs.rename(`./files/${req.body.old}`,`./files/${req.body.New.split(' ').join('')}.txt`, (err) =>{
        res.redirect('/')
     } )
});

app.post('/create', (req , res) => {
   fs.writeFile(`./files/${req.body.Title.split(' ').join('')}.txt`, req.body.Details, (err) =>{
    res.redirect('/');
   })
});

app.post('/Delete', (req , res) => {
      fs.unlink(`./files/${req.body.filename}`, (err) => {
        if(err){
            console.log(err)
            res.status(500).send("An Error Occured While Deleting the File")
        }
        res.redirect('/');
      })
});

// app.get("/profile/:username", (req  , res ) => {
//     res.send(`Hello, ${req.params.username} are you doing well`);
// });


app.listen(3000, () => {
    console.log("Successful");
});

// console.log((path.join)(__dirname, "public"));

//------------------------------------------------------------------------------------------------------------------------------------------