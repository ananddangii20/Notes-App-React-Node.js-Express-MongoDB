
import notemodel from '../models/notesdb.js'


export const createnote =  async (req,res)=>{

try {
    const {title , content}= req.body;

    if(!title || !content){
        return res.status(400).json({messgae:" Title & Content both are required!"})
    }

    const newnote = new notemodel({title , content});
    await newnote.save();
    res.status(201).json(newnote);


} catch (error) {
    res.status(500).json({message: error.message})
}
};




export const getnote = async (req,res)=>{

    try {
const notesview = await notemodel.find().sort({createdAt:-1});
res.status(201).json(notesview);


        
    } catch (error) {
         res.status(500).json({message: error.message})
    }
};


export const updatenote = async (req,res)=>{
    try {
const {title,content} = req.body;
const updatenote = await  notemodel.findByIdAndUpdate(req.params.id , {title , content},{new:true})
        if(!updatenote){
            return res.status(404).json({
                message: "Note is not updated!!"
            });
        }

        res.status(200).json(updatenote)
    } catch (error) {
         res.status(500).json({message: error.message})
    }
}

export const deletenote = async (req,res)=>{
    try {
const deletenote = await  notemodel.findByIdAndDelete(req.params.id)
        if(!deletenote){
            return res.status(404).json({
                message: "Note is not Deleted!!"
            });
        }

        res.status(200).json({message:"Note deleted !"})
    } catch (error) {
         res.status(500).json({message: error.message})
    }
}
