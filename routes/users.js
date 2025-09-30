const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const path = require('path');
const rootDir = require('../util/path');

router.use(bodyParser.urlencoded({ extended: false }));

router.get('/', (req, res,next)=>{
    res.sendFile(path.join(rootDir , 'views', 'users.html'));
});


router.get('/addUser',(req, res, next)=>{
    res.sendFile(path.join (rootDir, 'views' ,'addUser.html'));
});

router.post('/addUser' , (req,res,next)=>{
    console.log("username:" , req.body.username);
    console.log("age:" , req.body.age);
    console.log("gender:" , req.body.gender);
    res.redirect('/users')
});


module.exports = router;