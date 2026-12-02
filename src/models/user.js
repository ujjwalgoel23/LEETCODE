const {mongoose,Schema}=require('mongoose');

const UserSchema= new Schema({
    firstName:{
        type:String,
        required: true,
        minLength:3,
        maxLength:20
    },
    lastName:{
        type:String,
        minLength:3,
        maxLength:20
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        immutable:true
    },
    age:{
        type:Number,
        min:18,
        max:60
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    problemSolved:{
        type:[{
            type:Schema.Types.ObjectId,
            ref:'problem',
                    }],
        unique:true
    },
    password:{
        type:String,
        required:true
    },

},{
    timestamps:true
}) 

UserSchema.post('findOneAndDelete',async function (userInfo){
    if(userInfo){
        await mongoose.model('submission').deleteMany({userId: userInfo._id});
    }
})

const User= mongoose.model("user",UserSchema);

module.exports = User;