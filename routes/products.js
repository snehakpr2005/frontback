const express = require('express');
const router = express.Router()
const bodyParser = require('body-parser');
const path = require('path');
const rootDir = require('../util/path');

router.get('/',(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','products.html'));

});

router.get('/addProduct',(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','addProduct.html'))
});

router.post('/addProduct',(req,res,next)=>{
    console.log("Productname:" , req.body.productname);
    console.log("description:" , req.body.description);
    console.log("price:" , req.body.price);
    console.log("image:" , req.body.image);

    res.redirect('/products');
});

module.exports = router;