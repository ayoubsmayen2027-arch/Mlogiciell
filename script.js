let db;
let pageLoadTime = Date.now();

const request = indexedDB.open("SecureDB", 1);

request.onupgradeneeded = function (event) {

    db = event.target.result;

    if (!db.objectStoreNames.contains("users")) {

        const store = db.createObjectStore(
            "users",
            { keyPath: "username" }
        );

        store.createIndex(
            "username",
            "username",
            { unique: true }
        );
    }
};

request.onsuccess = function (event) {

    db = event.target.result;

    createDefaultUser();
};

function createDefaultUser() {

    const tx = db.transaction(
        "users",
        "readwrite"
    );

    const store = tx.objectStore("users");

    store.put({
        username: "admin",
        password: "admin123"
    });
}

document
.getElementById("loginForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();

    const honeypot =
        document.getElementById("website").value;

    const elapsed =
        Date.now() - pageLoadTime;

    if (honeypot !== "") {

        display("Bot detected.");
        return;
    }

    if (elapsed < 3000) {

        display("Suspicious request.");
        return;
    }

    if (username.length < 3) {

        display("Invalid username.");
        return;
    }

    const tx =
        db.transaction("users", "readonly");

    const store =
        tx.objectStore("users");

    const req =
        store.get(username);

    req.onsuccess = function() {

        const user = req.result;

        if (!user) {

            display("User not found.");
            return;
        }

        if (user.password !== password) {

            display("Bad password.");
            return;
        }

        display("Login successful.");
    };
});

function display(msg) {

    document
        .getElementById("message")
        .innerText = msg;
}

let captchaCode = "";

function generateCaptcha()
{
    const chars =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    captchaCode = "";

    for(let i=0;i<6;i++)
    {
        captchaCode +=
            chars.charAt(
                Math.floor(
                    Math.random()*chars.length
                )
            );
    }

    drawCaptcha();
}

function drawCaptcha()
{
    const canvas =
        document.getElementById("captchaCanvas");

    const ctx =
        canvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle =
        "#f0f0f0";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for(let i=0;i<20;i++)
    {
        ctx.strokeStyle =
            randomColor();

        ctx.beginPath();

        ctx.moveTo(
            random(canvas.width),
            random(canvas.height)
        );

        ctx.lineTo(
            random(canvas.width),
            random(canvas.height)
        );

        ctx.stroke();
    }

    for(let i=0;i<captchaCode.length;i++)
    {
        ctx.save();

        ctx.font =
            "28px Arial";

        ctx.fillStyle =
            randomColor();

        ctx.translate(
            25 + i*28,
            35
        );

        ctx.rotate(
            ((Math.random()-0.5)*0.8)
        );

        ctx.fillText(
            captchaCode[i],
            0,
            0
        );

        ctx.restore();
    }
}

function random(max)
{
    return Math.floor(
        Math.random()*max
    );
}

function randomColor()
{
    return 'rgb('+
        random(255)+','+
        random(255)+','+
        random(255)+')';
}

document
.getElementById("verifyBtn")
.addEventListener(
    "click",
    function()
    {
        let input =
            document
            .getElementById(
                "captchaInput"
            )
            .value
            .trim()
            .toUpperCase();

        let result =
            document
            .getElementById(
                "result"
            );

        if(input === captchaCode)
        {
            result.style.color =
                "green";

            result.innerHTML =
                "Verification OK";
        }
        else
        {
            result.style.color =
                "red";

            result.innerHTML =
                "Invalid CAPTCHA";

            generateCaptcha();
        }
    }
);

document
.getElementById("refreshBtn")
.addEventListener(
    "click",
    generateCaptcha
);

generateCaptcha();