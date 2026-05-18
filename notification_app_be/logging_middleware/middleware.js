async function validate(req,res,next){
    const {stack,level,package,message}=req.body;
    const stackArr=["frontend","backend"];
    const levelArr=["debug","info","warn","error","fatal"];
    if(!stackArr.includes(stack) || !levelArr.includes(level)){
        res.status(501).json({
            message:"Invalid log"
        })
    }
}
