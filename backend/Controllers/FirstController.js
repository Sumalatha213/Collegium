const express = require("express");
const bodyparser = require('body-parser');
const MyDB = require("../Models/FirstModel");


const Set_user = async(req,res) => {
    var data= req.body;
    console.log(data);
    MyDB.insertMany(data)
    .then(result =>{
      
        return res.status(201).json("all records inserted");
    })
    .catch(err=>{
        return res.status(500).json(err);
    })

}
const getAllData = async(req,res)=>{
    MyDB.find()
    .then(result =>{

        return res.status(200).json(result);
        })
        .catch(err=>{
            return res.status(500).json(err);
            })

}
const hello = async(req,res) =>{
     console.log("Hello brooo");
}
exports.hello = hello;
exports.getAllData = getAllData;
exports.set_user = Set_user;