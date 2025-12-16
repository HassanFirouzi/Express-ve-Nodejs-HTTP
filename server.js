// * Düz Node.js HTTP Sunucusu Örneği

const http = require('http')
const fs = require('fs')
const bodyParser = require('./utils/bodyParser')

const server = http.createServer(async (req, res)=>{

    console.log("ENDPOINT:", req.url);
    console.log("METOD:", req.method);

    const URL = req.url;
    const METHOD = req.method

    if(URL == '/users'){

        if(METHOD == 'GET') {
         
            const users = JSON.parse(fs.readFileSync('./data/users.json', 'utf-8'))

            res.statusCode = 200
            res.end(
                JSON.stringify({
                    success: true,
                    message: "Kullanicilar basariyla getirildi",
                    data: users

                })
            )
            
        }

        if(METHOD == 'POST'){
  
            let users = fs.readFileSync('./data/users.json', 'utf-8');
            const reqBody = await bodyParser(req);

            console.log(reqBody);
        }

            return;

    }

    if(URL == '/posts'){
        res.statusCode = 200
        res.end('Gonderiler tarafina istek attiniz.')
        return
    }
    if(URL == '/'){
        res.statusCode = 200
        res.end('Sunucu calisiyor')
        return
    }
    res.statusCode = 404
    res.end(`Istek attiginiz endpoint (${URL}) sunucuda mevcut degil`)
    
});


const PORT = 4500

server.listen(PORT, ()=>{
    console.log('Sunucu calismaya basladi');
    
})


