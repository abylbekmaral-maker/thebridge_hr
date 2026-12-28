const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const PASSWORD = process.env.HR_PASSWORD;
const SECRET = process.env.SESSION_SECRET;

if (!PASSWORD || !SECRET) {
    throw new Error("Missing environment variables");
}

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(express.urlencoded({
    extended: false,
    limit: "4kb"
}));

app.use(session({
    name: "hr_session",
    secret: SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 8 * 60 * 60 * 1000
    }
}));

app.use((req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: "잠시 후 다시 시도해 주세요."
});

function hash(value) {
    return crypto.createHash("sha256")
        .update(value)
        .digest();
}

app.get("/login", (req, res) => {
    if (req.session.authenticated) {
        return res.redirect("/");
    }

    res.sendFile(path.join(__dirname, "login.html"));
});

app.post("/login", loginLimiter, (req, res) => {
    const password = req.body.password;

    if (
        typeof password === "string" &&
        crypto.timingSafeEqual(
            hash(password),
            hash(PASSWORD)
        )
    ) {
        return req.session.regenerate(err => {
            if (err) return res.sendStatus(500);

            req.session.authenticated = true;

            req.session.save(err => {
                if (err) return res.sendStatus(500);
                res.redirect("/");
            });
        });
    }

    res.redirect("/login?error=1");
});

app.use((req, res, next) => {
    if (req.session.authenticated) {
        return next();
    }

    res.redirect("/login");
});

app.post("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) return res.sendStatus(500);

        res.clearCookie("hr_session");
        res.redirect("/login");
    });
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});
app.get("/viewer.html", (req, res) => {
    res.sendFile(path.join(__dirname, "viewer.html"));
});
app.use("/resumes", express.static(
    path.join(__dirname, "resumes")
));

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
