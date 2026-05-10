const User = require('../models/User');
const bcrypt = require("bcryptjs");
const auth = require("../auth");


//[SECTION] User Registration
module.exports.registerUser = (req, res) => {

    if (req.body.mobileNo.length !== 11) {
        return res.status(400).send(false);
    }

    if (!req.body.email.includes("@")) {
        return res.status(400).send(false);
    }

    if (req.body.password.length < 8) {
        return res.status(400).send(false);
    }

    const newUser = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        mobileNo: req.body.mobileNo,
        password: bcrypt.hashSync(req.body.password, 10)
    });

    return newUser.save()
    .then(newUser => {
        res.status(201).send(newUser);
    })
    .catch(err => errorHandler(err, req, res));
}

//[SECTION] User Login
module.exports.loginUser = (req, res) => {

    if(req.body.email.includes("@")) {  

        return User.findOne({ email: req.body.email })
        .then(result => {


            if(result == null) {

                return res.status(404).send(false);
            } else {

                const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);

                if(isPasswordCorrect) {
                    console.log(isPasswordCorrect)
                    return res.status(200).send({ access : auth.createAccessToken(result)});
                } else {
                    return res.status(401).send(false);
                }
            }
        })
        .catch(error => errorHandler(error, req, res));

    } else {
        return res.status(400).send(false);
    }
}