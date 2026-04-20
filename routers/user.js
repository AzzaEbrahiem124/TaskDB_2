
const express = require('express')
const User = require('../models/user')
const send = require('send')

const router = express.Router()

router.post('/user', async (req, res) => {
    try {
        const user = new User(req.body)
        await user.save()
        res.status(201).send(user)
    } catch (e) {
        res.status(400).send(e)
    }
})
//Get
router.get('/user', (req, res) => {
    User.find({}).then((user) => {
        res.status(200).send(user)
    }).catch((e) => {
        res.status(500).send(e)
    })

}
)
/////////////////////////////////////////////////
router.get('/user/:id', (req, res) => {
    const _id = req.params.id
    User.findById(_id).then((user) => {
        if (!user) {
            return res.status(404).send("UNABLE TO FIND USER")
        }
        res.status(200).send(user)
    }).catch((e) => {
        res.status(500).send(e)
    })
})
/////////////////////////////////////////////////
//patch
router.patch('/user/:id', async (req, res) => {
    try {
        const _id = req.params.id
        const user = await User.findByIdAndUpdate(_id, req.body, {
            new: true,
            runValidators: true
        })
        if (!user) {
            return res.status(404).send('NO USER FOUNDED')
        }
        res.status(200).send(user)
    }
    catch (error) {
        res.status(400).send(error)
    }
})
///////////////////////////////////////////////////////////
//Delete
router.delete('/user/:id', async (req, res) => {
    try {
        const _id = req.params.id
        const user = await User.findByIdAndDelete(_id)
        if (!user) {
            return res.status(404).send('UNABLE TO FIND USER')
        }
        res.status(200).send(user)
    }
    catch (e) {
        res.status(500).send(e)
    }
}
)
module.exports = router