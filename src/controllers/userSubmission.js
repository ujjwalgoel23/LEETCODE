const Problem=require("../models/problem"); 
const Submission=require("../models/submission");
const {getLanguageById,submitBatch,submitToken}= require("../utils/problemUtility");

 
 const submitCode = async(req,res)=>{
     
    try{
        const userId = req.result._id;
        const problemId = req.params.id;

        const {language, code}= req.body;

        if(!userId || !code || !problemId || !language)
            return res.status(400).send("Some Field is  Missing");

        //fetch the problem from the database
        const problem = await Problem.findById(problemId);

        //phle submission ko store kra du...
        const submittedResult= await Submission.create({
            userId,
            problemId,
            code,
            language,
            status:'pending',
            testCasesTotal: problem.hiddenTestCases.length(),
        })

        //judge0 ko code submit krna hai..
                const languageId= getLanguageById(language);
                
                const submissions = problem.hiddenTestCases.map((testcase)=>({
                    source_code:completeCode,
                    language_id:languageId,
                    stdin:testcase.input,
                    expected_output:testcase.output
            
                 }));

                 const submitResult= await submitBatch(submissions);

                 const resultToken=submitResult.map((value)=>value.token);

                 const testResult = await submitToken(resultToken);

                 let testCasesPassed = 0;
                 let runtime=0;
                 let memory=0;
                 let status='accepted'; 
                 let errorMessage=null;

                 // aab submission wala update krange 
                 for( const test of testResult){
                    if(test.status_id==3) {
                        testCasesPassed++;
                        runtime=runtime+ parseFloat(test.time);
                        memory= Math.max(memory,test.memory);                 
                    }
                    else{
                        if(test.status_id==4)  {
                            status='Error';
                            errorMessage=test.stderr;
                        }  
                        else {
                            status='Wrong';
                            errorMessage=test.stderr;
                        }

                        

                    }
                 }

                 //store the result in database in submission

                 submittedResult.status=status;
                 submittedResult.testCasesPassed = testCasesPassed;
                 submittedResult.errorMessage = errorMessage;
                 submittedResult.memory = memory;
                 submittedResult.runtime = runtime;  
                 
                 await submittedResult.save();

               //  problem id ko insert krnge userschema ke probelmsolved mein if it is not present there..
             // request.result ke andar user ki infomation save hai 
               if(!req.result.problemSolved.includes(problemId) ){
                req.result.problemSolved.push(problemId);
                await req.result.save();
               }

                 res.status(201).send(submittedResult);

    }
    catch(err){
        res.status(500).send('ERROR: '+err);      
    }

 }

const runCode = async(req,res)=>{
    
    try{
        const userId = req.result._id;
        const problemId = req.params.id;

        const {language, code}= req.body;

        if(!userId || !code || !problemId || !language)
            return res.status(400).send("Some Field is  Missing");

        //fetch the problem from the database
        const problem = await Problem.findById(problemId);

        //judge0 ko code submit krna hai..
                const languageId= getLanguageById(language);
                
                const submissions = problem.visibleTestCases.map((testcase)=>({
                    source_code:code,
                    language_id:languageId,
                    stdin:testcase.input,
                    expected_output:testcase.output
            
                 }));

                 const submitResult= await submitBatch(submissions);

                 const resultToken=submitResult.map((value)=>value.token);

                 const testResult = await submitToken(resultToken);

                 res.status(201).send(testResult);

    }
    catch(err){
        res.status(500).send('ERROR: '+err);      
    }


}

 module.exports={submitCode,runCode};