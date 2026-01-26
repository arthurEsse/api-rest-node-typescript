import { Router } from "express";

const router = Router();

router.post('/teste', (req, res)=>{
    console.log(req.query.capiroto);
    //return res.send(req.body);
    return res.json(req.body);
});

export {router};