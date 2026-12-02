const {mongoose,Schema}=require('mongoose');

const submissionSchema= new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    problemId:{
        type:Schema.Types.ObjectId,
        ref:'problem',
        required:true
    },
    code:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true,
        enum:['javascript','python','c++','java','c','typescript']
    },
    status:{
        type:String,
        enum:['pending','accepted','wrong','error']
    },
    runtime:{
        type:Number, //milisecond
        default:0
    },
    memory:{
        type:Number,
        default:0
    },
    errorMessage:{
        type:String,
        default:''
    },
    testCasesPassed:{
        type:Number,
        default:0
    },
    testCasesTotal:{
         type:Number,
         default:0
    }
},{
    timestamps:true
}) 
submissionSchema.index({userId:1 , problemId:1}); //1 denotes the ascending order

const Submission= mongoose.model("submission",submissionSchema);

module.exports = Submission;