/* eslint-disable */
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');
const history = require('connect-history-api-fallback');
require('dotenv').config()
const express = require('express');

let apiInternal = process.env.VUE_APP_GENESIS_API_URL
let port = process.env.VUE_APP_SERVER_PORT

const internal = {
    "target": apiInternal,
    "changeOrigin": true, // needed for virtual hosted sites
    "ws": true, // proxy websockets
    "secure": false,
    "pathRewrite": {
        '^/genesis-api': ''
    },
}

const internalProxy = createProxyMiddleware(internal);

let app = express();
app.use('/genesis-api', internalProxy);

const staticFileMiddleware = express.static(path.join(__dirname + '/dist'));

app.use(staticFileMiddleware);
app.use(history({
    disableDotRule: true,
    verbose: true
}));
app.use(staticFileMiddleware);

app.get('/', function (req, res) {
    res.render(path.join(__dirname + '/dist/index.html'));
    req.body
});

app.listen(port);
console.log('server started on port ' + port);