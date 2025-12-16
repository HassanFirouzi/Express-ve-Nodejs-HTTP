const getUsers = (req, res)=>{
    res.status(200).send('Express sunucunun users tarafina GET istegi attiniz.')
    }

const addUser = (req, res)=>{

    console.log('Istegin Govdesi: \n', req.body)

    res.status(201).send('Express sunucunun users tarafina POST istegi attiniz.')
}

    module.exports = {getUsers, addUser}