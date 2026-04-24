import mongoose, { Schema, model, models } from "mongoose";

const LinkSchema = new Schema({
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  }, 
  username:{type:String, required:true },
  title: { type: String, required: true },
  url: { type: String, required: true },
},{
    timestamps:true
});

const Link = models.Link || model("Link", LinkSchema);
export default Link;