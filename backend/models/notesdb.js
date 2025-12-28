import mongoose from 'mongoose';

const notesschema = mongoose.Schema({
  title:{
    type:String,
    required:true,
    trim:true
  },
content:{
    type:String,
    required:true,

}

},{
    Timestamps:true 
});

const notemodel = mongoose.model('notesapp' , notesschema);

export default notemodel;