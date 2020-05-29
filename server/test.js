function encrypt(source, userId){
    userId = userId.toUpperCase();
    let dest = "";
    let x = "aA!dD$jJ*zZ+";
    source = source.trim().padEnd(20);
    userId = userId.trim().padEnd(20);

    let j = 0;
    for(let i=0; i<source.length; i++){
        j += source.charCodeAt(i);
    }
    j = j % 87;

    for(let i=0; i<source.length; i++){
        t = source.charCodeAt(i) * userId.charCodeAt(i % userId.length) * x.charCodeAt(i % 12) + j;
        dest += String.fromCharCode(t % 95 + 32);
    }

    return dest;
}

console.log( encrypt("207190", "207190") )