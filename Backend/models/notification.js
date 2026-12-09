import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 type:{type:String,enum:['checkin','selfcare','kindness','weekly'],required:true},
 day:{type:String,required:true}, read:{type:Boolean,default:false}
},{timestamps:true});
schema.index({user:1,type:1,day:1},{unique:true});
schema.index({user:1,createdAt:-1});
export default mongoose.model('Notification',schema);
