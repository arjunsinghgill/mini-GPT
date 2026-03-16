// ASG portfolio src https
// March 9, 2026
// Arjun Singh Gill

const fs    = require('fs');
const path  = require('path');
const { URL } = require('url');
const https = require('https');
const { WebSocketServer } = require('ws');
const { OpenAI } = require('openai');

const openai_client = new OpenAI( { apiKey: process.env.GPT_API_KEY });

// TLS certificate options
const HTTPS_TLS_CERTS = {
  key   : fs.readFileSync( path.resolve( __dirname, './certs/src.https.certs.tls.key' ) ),
  cert  : fs.readFileSync( path.resolve( __dirname, './certs/src.https.certs.tls.cert' ) ),
};

// HTTPS routes
const HTTPS_ROUTES = require( path.resolve( __dirname, './routes/src.mini_GPT.https.routes.js' ) );

// Create the HTTPS server
const HTTPS_TLS_SERVER = https.createServer( HTTPS_TLS_CERTS, async (req,res) => {
  // Wrap the route handler call in a try-catch block
  try {
    // parse the url
    let TMP_url_parsed = new URL( req.url, "https://localhost:8082/" );
    // store the pathname
    let TMP_pathname = TMP_url_parsed.pathname;
    // trim the last slash in url pathname
    if( TMP_pathname[ TMP_pathname.length - 1 ] == '/' )
    {
      // remove the last forward slash
      TMP_pathname = TMP_pathname.slice(0,-1);
      // if pathname is empty, then serve the home route
      if( TMP_pathname == '' ) TMP_pathname = '/';
    }
    // if pathname in routes, serve it
    if( TMP_pathname in HTTPS_ROUTES ) {
      // serve the route
      await HTTPS_ROUTES[ TMP_pathname ]( req, res, TMP_url_parsed );
    } else {
      res.setHeader('Content-Type','text/html');
      res.writeHead(404);
      res.end('Sorry, could not complete the request.');
    }
  } catch(err) {
    res.setHeader('Content-Type','text/html');
    res.writeHead(200);
    res.end('Sorry, could not complete the request.');
  }

} );

// Create the WebSocket server
const WSS_TLS_SERVER = new WebSocketServer( { server: HTTPS_TLS_SERVER } );

WSS_TLS_SERVER.on( 'connection', function connection(ws) {


  ws.on( 'message', async (data) => {

    let text = data.toString();

    // HTTP version
    const openai_response = await openai_client.responses.create({
      model: "gpt-5-nano",
      input: text
    });

    ws.send( openai_response.output_text );
    // HTTP version END

    // Streaming WebSocket Version
    // Create an openai streaming responses client
//1//     const openai_stream = await openai_client.responses.create({
//1//       model: "gpt-5-nano",
//1//       input: [ { role: "user", content: text, }], 
//1//       stream: true 
//1//     });
//1// 
//1//     for await ( const stream_event of openai_stream ) {
//1//       switch( stream_event.type )
//1//       {
//1// //        case 'response.output_text.delta':
//1// //          ws.send(stream_event.delta);
//1// //          break;
//1//         case 'response.output_text.done':
//1//           ws.send(stream_event.text);
//1//           break
//1//         default: console.error('Uknown Event Type:',stream_event);
//1//       }
//1// //      ws.send(stream_event);
//1//     }
    // Streaming websocket version END
  } );

});

HTTPS_TLS_SERVER.listen(8082);


console.log('HTTPS server running at port : 8082');

