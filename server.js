const express = require("express");
const session = require("express-session");
const path  = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.use(session({
    secret: "mysecretKey123",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, "public")));

const users = {
    admin: "1234",
    dave: "pass"
};

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (users[username] && users[username] === password ) {
        req.session.user = username;
        return res.json({success: true});
    }
    res.json({ success: false,  message: "Invalid credentials"});
});

app.get("/session", (req, res) => {
    if (req.session.user) {
        res.json({ loggedIn: true, user: req.session.user });
    }
    else {
        res.json({ loggedIn: false});
    }
});

app.post("/logout", (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});