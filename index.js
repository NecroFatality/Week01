//CS55.13 FALL 2025 WEEK 01 
//JORGE SANTIAGO (=ФェФ=)
let http = require("http");


let myserver = http.createServer(

function( myRequest, myResponse) {
    console.log( myRequest.url );

    let mytext

    if ( myRequest.url === '/hello'){
        mytext = "WELCOME IN"
     } else {
        mytext = " ACCESS DENIED"
     } 

     if ( myRequest.url === '/1234'){
        mytext = "I know this one!..5678!..right?"
     } 

     if ( myRequest.url === '/whatisthemusicoflife?'){
        mytext = "Silence, my brother."
     } 

     myResponse.writeHead( 200, {"Content-Type": "text/plain"} );

     myResponse.end( mytext + "\n" + "hi ethan");
}

);

myserver.listen( 8080, "127.0.0.1" );