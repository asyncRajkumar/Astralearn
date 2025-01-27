import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {   user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
        name:{type:String,required:true},
        duration:{type:String,required:true},
        fee:{type:String,required:true},
        isOnline:Boolean,
        description:{type:String,required:true}
    },{ timestamps: true });

const Course = mongoose.model("Course", courseSchema);

export default Course;
