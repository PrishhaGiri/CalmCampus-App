import mongoose from 'mongoose';
const goalSchema = new mongoose.Schema({
 id: {type:String, required:true, maxlength:100},
 title: {type:String, required:true, trim:true, maxlength:100},
 icon: {type:String, enum:['stress','active','social','routine'], default:'routine'},
 completed: {type:Boolean, default:false}
}, {_id:false});
const userSchema = new mongoose.Schema({
 name:{type:String, required:true, trim:true, maxlength:80},
 email:{type:String, required:true, unique:true, lowercase:true, trim:true},
 password:{type:String, required:true, select:false},
 goals:{type:[goalSchema], default:undefined},
 interests:{type:[String], default:[]}
}, {timestamps:true});
export default mongoose.model('User',userSchema);