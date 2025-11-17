const { faker } = require('@faker-js/faker');
const mysql=require("mysql2");
const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require('method-override');

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,'/views'));

const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    database:"delta_app",
    password:"vinisha15"
});


let getRandomUser=()=>{
    return [
        
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password()]
        
    }
// let data=[];
//     for(i=1;i<=100;i++){
//       data.push(getRandomUser());
    
//     }
// let q='insert into temp values ?';
// try{
//     connection.query(q,[data],(err,result)=>{
//         if(err) throw err;
//         console.log(result);
//     })
// }catch(err){
//     console.log(err);
// }

app.listen("3000",()=>{
    console.log("listening to requests");
});

//home page
app.get("/",(req,res)=>{
    // let q1=`delete from temp where sno='101'`;
    let q=`select count(*) from temp`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            // console.log("record deleted");
            let count=result[0]['count(*)']
            res.render("home.ejs",{count});
          });
          
      }catch(err){
          console.log(err);
      }
    })
    // connection.end();

//add new user
app.get("/new",(req,res)=>{
       res.render('newuser.ejs');
 })

app.post("/users",(req,res)=>{
    let {id,username,email,password}=req.body;
    console.log(req.body);
    let q=`insert into temp values(?,?,?,?)`;
    let values=[id,username,email,password];
    try{
       connection.query(q,values,(err,result)=>{
        if(err) throw err;
        console.log(result);
        res.redirect('/users');
       })

    }catch(err){
      res.render("error occurred");
    }
});
      
//view users
  app.get("/users",(req,res)=>{
      let q=`select * from temp`;
      try{
    connection.query(q,(err,users)=>{
        if(err) throw err;
        // console.log(users);
        // res.send("success");
        res.render("showusers.ejs",{users});
        });
          
      }catch(err){
          console.log(err);
      }
        
    });
     //Edit
    app.get('/:id/users/edit',(req,res)=>{
        let {id}=req.params;
        let q=`select * from temp where id='${id}'`;
      try{
       connection.query(q,(err,user)=>{
        if(err) throw err;
        console.log(user);
        let users=user[0];
        res.render("edit.ejs",{users});
        });
          
      }catch(err){
          console.log(err);
      }

    });
//update
app.patch('/:id/users',(req,res)=>{
        let {id}=req.params;
        let {username:formUser,password:formPass}=req.body;
        let q=`select * from temp where id='${id}'`;
        console.log(formPass);
      try{
       connection.query(q,(err,user)=>{
        if(err) throw err;
        console.log(user);
        let users=user[0];
        // res.send("updated");
        if(formPass!=users.password){
           res.send("wrong password");
        }else{
            let newUser=formUser;
            let newPass=formPass;
            let q2=`update temp set username='${newUser}' where id='${id}'`;
            connection.query(q2,(err,result)=>{
                if(err) throw err;
                res.redirect('/users');
            });
        }
        
        });
          
      }catch(err){
          console.log(err);
          res.send("Error in DB");
      }

    });

    //delete
    app.delete('/:id',(req,res)=>{
        let {id}=req.params;
        let q=`delete from temp where id='${id}'`;
      try{
       connection.query(q,(err,user)=>{
        if(err) throw err;
        // res.send("deleted");
        res.redirect('/users');
        });
          
      }catch(err){
          console.log(err);
      }


    });



  