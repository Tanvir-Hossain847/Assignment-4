function  onlyCharacter( str ) {
        if(typeof str !== "string"){
            return  "Invalid";
        }
        
         const cleanstr = str.split(" ").join("");
         let capitalized = cleanstr.toUpperCase()
    return capitalized;        
}
