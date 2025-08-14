function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return "Invalid";
    }
    if(marks.length === 0){
        return {finalScore: 0,
                pass: 0,
                fail: 0,}}

    const passMark = 40;
    let total = 0;
    let pass = 0;
    let fail = 0;

          for(let mark of marks){
            total += mark;
            
            if(mark >= passMark){
                mark = pass;
                pass++;
            }  else{
                  fail++;
               }}

         return {
            finalScore : Math.round(total / marks.length),
            pass: pass,
            fail: fail
         };
}

console.log(resultReport(100));

