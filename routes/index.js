const express = require("express");
const router = express.Router();

const messages = [
    {
        id: Date.now(),
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        id: Date.now(),
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
];


router.get("/", (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages: messages })
})

router.get("/new", (req, res) => {
    res.render("form")
})

router.post("/new", (req, res) => {
    const { user, userText } = req.body;
    if (!user || !userText) {
        return res.status(400).json({ error: "All fields are required." })
    }
    messages.push({ text: userText, user: user, added: new Date(), id: Date.now() })
    res.redirect("/")
    // window.location.reload()
})

router.get("/message/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = messages.findIndex(m => m.id === id)
    const text = messages[index].text
    const user = messages[index].user
    const added = messages[index].added

    res.render("messages", { text, user, added})
})

module.exports = router