const express=require("express");

const router=express.Router();


const {

borrowBook,
returnBook,
userHistory,
allRecords

}=require("../controllers/borrowController");



router.post("/borrow",borrowBook);

router.post("/return",returnBook);

router.get("/user",userHistory);

router.get("/all",allRecords);



module.exports=router;