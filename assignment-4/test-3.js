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
