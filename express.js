const express = require ('express');
const { getUsers, addUser } = require('./express/functions/userController');

const app = express();


// ^ atılan isteklerin "body" lerini okuyabilmek için çağırdığımız middleware(MW)
app.use(express.json())




// ~ Express rotalarintl (endpoint) belirliyoruz.
// app.get('/users', (req, res)=>{
//     res.status(200).send('Express sunucunun users tarafina GET istegi attiniz.')
// })
// app.post('/users', (req, res)=>{
//     res.status(201).send('Express sunucunun users tarafina POST istegi attiniz.')
// })
// -----------USTTEKILERI SOYLE BIRLESTIRE BILIRIZ

app.route('/users')
    .get(getUsers)
    .post(addUser)
// -------------------------------------

app.route('/posts')
    .get((req,res)=>res.send('Gonderiler tarafina GET istegi attiniz.'))
    .post((req,res)=>res.send('Gonderiler tarafina POST istegi attiniz'))

const PORT = 2000;

app.listen(PORT, ()=>{
    console.log('Sunucu ayaga kalkti.');
})