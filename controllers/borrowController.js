const User=require("../models/User");
const Book=require("../models/Book");
const BorrowRecord=require("../models/BorrowRecord");


const BORROW_LIMIT=3;



// Borrow Book

exports.borrowBook=async(req,res)=>{


try{


const {userId,bookId}=req.body;



const user=await User.findById(userId);

const book=await Book.findById(bookId);



if(!user){

return res.status(404).json({
message:"User not found"
});

}


if(!book){

return res.status(404).json({
message:"Book not found"
});

}



if(book.availableCopies<=0){

return res.status(400).json({
message:"No copies available"
});

}



const count=await BorrowRecord.countDocuments({

user:userId,

status:"borrowed"

});



if(count>=BORROW_LIMIT){

return res.status(400).json({
message:"Borrow limit reached"
});

}



const already=await BorrowRecord.findOne({

user:userId,

book:bookId,

status:"borrowed"

});



if(already){

return res.status(400).json({
message:"Book already borrowed"
});

}



book.availableCopies--;

await book.save();



const record=await BorrowRecord.create({

user:userId,

book:bookId

});



res.status(201).json(record);



}
catch(error){

res.status(500).json({
message:error.message
});

}

};





// Return Book

exports.returnBook=async(req,res)=>{


try{


const {userId,bookId}=req.body;



const record=await BorrowRecord.findOne({

user:userId,

book:bookId,

status:"borrowed"

});



if(!record){

return res.status(404).json({
message:"Borrow record not found"
});

}



record.status="returned";

record.returnedAt=new Date();


await record.save();



const book=await Book.findById(bookId);


book.availableCopies++;

await book.save();



res.json(record);



}
catch(error){

res.status(500).json({
message:error.message
});

}

};




// User History

exports.userHistory=async(req,res)=>{


const records=await BorrowRecord.find({

user:req.query.userId

})
.populate("book")
.sort({createdAt:-1});



res.json({

count:records.length,

records

});


};





// All Records


exports.allRecords=async(req,res)=>{


const records=await BorrowRecord.find()

.populate("user","username email")

.populate("book","title author")

.sort({createdAt:-1});



res.json({

count:records.length,

records

});


};