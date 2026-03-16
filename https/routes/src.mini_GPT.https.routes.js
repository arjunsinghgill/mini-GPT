// ASG portfolio
// mini_GPT src https routes
// March 10, 2026
// Arjun Singh Gill

const MOD_fs    = require('fs');
const MOD_fsp   = require('fs/promises');
const MOD_path  = require('path');


// Font Routes
const FILES_fonts = {
  chiron_go_round_regular: MOD_fs.readFileSync( MOD_path.resolve( __dirname, '../fonts/chiron_go_round_regular.ttf') ),
  jura_regular: MOD_fs.readFileSync( MOD_path.resolve( __dirname, '../fonts/jura_regular.ttf') ),
  poiret_one_regular: MOD_fs.readFileSync( MOD_path.resolve( __dirname, '../fonts/poiret_one_regular.ttf') ),
};

const FILES_route_home = {
  html : MOD_fs.readFileSync( MOD_path.resolve( __dirname, './home/src.mini_GPT.https.routes.home.html'), 'utf8' ),
  js   : MOD_fs.readFileSync( MOD_path.resolve( __dirname, './home/src.mini_GPT.https.routes.home.js'), 'utf8' ),
  css  : MOD_fs.readFileSync( MOD_path.resolve( __dirname, './home/src.mini_GPT.https.routes.home.css'), 'utf8' ),
};

let ROUTES_https = {
  '/': async function( IN_req, IN_res, IN_url_parsed) {
    IN_res.setHeader('Content-Type','text/html');
    IN_res.writeHead(200);
    IN_res.end( FILES_route_home.html );
  },
  '/js/home': async function( IN_req, IN_res, IN_url_parsed) {
    IN_res.setHeader('Content-Type','text/javascript');
    IN_res.writeHead(200);
    IN_res.end( FILES_route_home.js );
  },
  '/css/home': async function( IN_req, IN_res, IN_url_parsed) {
    IN_res.setHeader('Content-Type','text/css');
    IN_res.writeHead(200);
    IN_res.end( FILES_route_home.css );
  },
  '/fonts/chiron_go_round_regular': async function( IN_req, IN_res, IN_url_parsed )
  {
    IN_res.setHeader('Content-Type','font/ttf');
    IN_res.writeHead(200);
    IN_res.end( FILES_fonts.chiron_go_round_regular );
  },
  '/fonts/jura_regular': async function( IN_req, IN_res, IN_url_parsed )
  {
    IN_res.setHeader('Content-Type','font/ttf');
    IN_res.writeHead(200);
    IN_res.end( FILES_fonts.jura_regular );
  },
  '/fonts/poiret_one_regular': async function( IN_req, IN_res, IN_url_parsed )
  {
    IN_res.setHeader('Content-Type','font/ttf');
    IN_res.writeHead(200);
    IN_res.end( FILES_fonts.poiret_one_regular );
  },
};

module.exports = ROUTES_https;
