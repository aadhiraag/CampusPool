const http = require('http');

http.get('http://127.0.0.1:5000/api/notes', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => console.log(data));
});
