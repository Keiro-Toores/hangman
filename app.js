const wordContainerDiv = document.getElementById('word-container');

const word = 'Kuressaare Ametikool';

let guess = '';

[...word].forEach(char => {

    //console.log(char, char.match(/[\p{Letter}\p{Mark}]+/gu))
    if ( char.match(/[\p{Letter}\p{Mark}]+/gu) ) {
        guess += '_ ';
    } else {
        guess += char + '  ';
    }

});

guess = guess.trim();
wordContainerDiv.textContent = guess;

document.addEventListener('keydown', e=>{
    //console.log(e.code, e.key);
    
    for ( let i = 0; i < word.length; i++) {
        let c = word[i].toLowerCase();
        if ( c== e.key.toLowerCase() ) {
            let aGuess = guess.split('');
            aGuess[i*2] = word[i];
            guess = aGuess.join('');
            //console.log(c, e.key.toLowerCase(), guess);
        }
        
    }
     wordContainerDiv.innerText = guess;
});

function isLetter ( c ) {
    return !!c.match(/[\p{Letter}\p{Mark}]+/gu);
}