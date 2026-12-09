import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,unique:true},
 checkin:{type:Boolean,default:true}, selfcare:{type:Boolean,default:true},
 kindness:{type:Boolean,default:true}, weekly:{type:Boolean,default:false},
 time:{type:String,default:'18:00',match:/^(?:[01]\d|2[0-3]):[0-5]\d$/}
},{timestamps:true});
export default mongoose.model('NotificationPreference',schema);
