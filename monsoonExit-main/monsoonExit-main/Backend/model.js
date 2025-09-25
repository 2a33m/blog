//Write missing codes here
const mongoose= require('mongoose')

const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});

//Write missing codes here
var inputs=mongoose.model("inputModel",schema)
module.exports=inputs