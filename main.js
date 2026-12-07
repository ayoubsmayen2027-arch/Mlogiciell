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

let captchaResult = 0;
let pageStart = Date.now();

let mouseMoved = false;

document.addEventListener(
    "mousemove",
    function()
    {
        mouseMoved = true;
    }
);

function generateChallenge()
{
    let a =
        Math.floor(Math.random()*10)+1;

    let b =
        Math.floor(Math.random()*10)+1;

    captchaResult = a + b;

    document.getElementById(
        "question"
    ).innerHTML =
        `What is ${a} + ${b} ?`;
}

function verifyBot()
{
    let value =
        parseInt(
            document.getElementById(
                "answer"
            ).value
        );

    let human =
        document.getElementById(
            "humanCheck"
        ).checked;

    let elapsed =
        Date.now() - pageStart;

    if(elapsed < 3000)
    {
        showError(
            "Too fast."
        );
        return;
    }

    if(!mouseMoved)
    {
        showError(
            "Mouse activity required."
        );
        return;
    }

    if(!human)
    {
        showError(
            "Check human verification."
        );
        return;
    }

    if(value !== captchaResult)
    {
        showError(
            "Wrong answer."
        );

        generateChallenge();

        return;
    }

    document.getElementById(
        "botModal"
    ).style.display =
        "none";
}

function showError(msg)
{
    document.getElementById(
        "msg"
    ).innerHTML = msg;
}

generateChallenge();