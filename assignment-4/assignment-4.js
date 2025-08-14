function totalFine( fare ) {
    const fine = fare + fare*(20 / 100) + 30 ;
    if(fare > 0 && typeof fare === "number"){
        return fine;
    }
    else{
        return "Invalid"
    }
}





function  onlyCharacter( str ) {
        if(typeof str !== "string"){
            return  "Invalid";
        }
        
         const cleanstr = str.split(" ").join("");
         let capitalized = cleanstr.toUpperCase()
    return capitalized;        
}




function  bestTeam( player1, player2 ) {
    if(typeof player1 !== "object" || typeof player2 !== "object"){
        return "Invalid";
    }
    const player1_score = player1.foul + player1.cardY + player1.cardR;
    const player2_score = player2.foul + player2.cardY + player2.cardR;
    if(player1_score < player2_score){
        return player1.name;
    }
    else if(player1_score === player2_score){
        return "Tie";
    }
    else{
        return player2.name;
    }
}





function  isSame(arr1 , arr2 ) {
  
  if(!Array.isArray(arr1) || !Array.isArray(arr2)){
    return "Invalid";
  }

    if(arr1.length !== arr2.length){
    return false;
  }

  for(i = 0; i < arr1.length; i++){
    if(arr1[i] !== arr2[i]){
      return false;
    }
  }
  return true;
  }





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

