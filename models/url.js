import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({

    
    shortCode : {
        type: String, 
        required: true,
        unique: true
    },
    url : {
        type: String,
        required: true 
    },
    clicks :{
        type : Number, 
        default: 0,
        
    }

}, {
    timestamps: true
})




const Url = mongoose.model( "Url", urlSchema);

export default Url;