const express = require('express')
const Router = express.Router();
const connection = require('../db/db')
exports.createInstance =  (req, res) => {
    try {
        const { name, description } = req.body;
        if (!name || !description) return res.status(400).json({ error: "Name and description is required" })
         connection.query(
            "INSERT INTO instance(name,description) VALUES(?,?)",[name,description],
            (err,result)=>{
                if(err){
                    return res.status(500).json({error:"database error",details:err})
                }
                res.status(201).json({message:"Instance created succesfully",id: result.insertId })
            }
        )
    } catch (error) {
        return res.status(500).json({error:"Internal server error",details:err})
    }
}

exports.getInstances= (req,res)=>{
    try {
         connection.query(
            "SELECT * from instance",
             (err,rows)=>{
                if(err){
                    return res.status(500).json({error:"database error",details:err})
                }
                res.status(201).json({message:"Instance here",data:rows })
            }
        )
    } catch (error) {
        return res.status(500).json({error:"Internal server error",details:err})
    }
}


exports.getInstanceById=(req,res)=>{
    try {
        const {id} = req.params
        connection.query(
            "SELECT * from instance where id = ?",[id],
              (err,rows)=>{
                if(err){
                    return res.status(500).json({error:"database error",details:err})
                }
                res.status(200).json({message:"Instance here",data:rows })
            }
        )
    } catch (error) {
           return res.status(500).json({error:"Internal server error",details:err})
    }
}

exports.updateInstance = (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        connection.query(
            "UPDATE instance SET name = ?, description = ? WHERE id = ?",
            [name, description, id],
            (err, result) => {
                if (err) {
                    return res.status(500).json({ error: "database error", details: err });
                }
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: "Instance not found" });
                }
                res.status(200).json({
                    message: "Instance Updated",
                    data: {
                        affectedRows: result.affectedRows,
                        changedRows: result.changedRows
                    }
                });
            }
        );
    } catch (error) {
        return res.status(500).json({ error: "Internal server error", details: error });
    }
};

exports.deleteInstance=(req,res)=>{
    try {
        
        const {id} = req.params
        connection.query(
            "DELETE FROM instance where id = ?",[id],
          (err)=>{
                if(err){
                    return res.status(500).json({error:"database error",details:err})
                }
                res.status(200).json({message:"Instance Deleted" })
            }
        )
    } catch (error) {
         return res.status(500).json({ error: "Internal server error", details: error });
    }
}