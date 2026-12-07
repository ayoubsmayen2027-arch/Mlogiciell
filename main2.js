"use strict";

let captcha = "";
let attempts = 0;
const maxAttempts = 5;

let mouseMoved = false;
let keyboardUsed = false;

const pageLoadTime = Date.now();

document.addEventListener("mousemove", () => {
    mouseMoved = true;
});

document.addEventListener("keydown", () => {
    keyboardUsed = true;
});

function randomInt(max)
{
    return Math.floor(Math.random() * max);
}

function randomColor()
{
    return `rgb(${randomInt(255)},${randomInt(255)},${randomInt(255)})`;
}

function generateCaptcha()
{
    const chars =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    captcha = "";

    for(let i = 0; i < 6; i++)
    {
        captcha += chars.charAt(
            randomInt(chars.length)
        );
    }

    drawCaptcha();
}

function drawCaptcha()
{
    const canvas =
        document.getElementById(
            "captchaCanvas"
        );

    const ctx =
        canvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle =
        "#f5f5f5";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for(let i = 0; i < 25; i++)
    {
        ctx.strokeStyle =
            randomColor();

        ctx.beginPath();

        ctx.moveTo(
            randomInt(canvas.width),
            randomInt(canvas.height)
        );

        ctx.lineTo(
            randomInt(canvas.width),
            randomInt(canvas.height)
        );

        ctx.stroke();
    }

    for(let i = 0; i < captcha.length; i++)
    {
        ctx.save();

        ctx.translate(
            20 + i * 35,
            45
        );

        ctx.rotate(
            (Math.random() - 0.5)
        );

        ctx.font =
            "bold 32px Arial";

        ctx.fillStyle =
            randomColor();

        ctx.fillText(
            captcha[i],
            0,
            0
        );

        ctx.restore();
    }
}

function showMessage(text, color)
{
    const msg =
        document.getElementById("message");

    msg.innerHTML = text;
    msg.style.color = color;
}

function lockUser()
{
    const btn =
        document.getElementById(
            "verifyBtn"
        );

    btn.disabled = true;

    showMessage(
        "Too many attempts. Blocked for 60 seconds.",
        "red"
    );

    setTimeout(() => {

        attempts = 0;

        btn.disabled = false;

        showMessage(
            "",
            "black"
        );

        generateCaptcha();

    }, 60000);
}

function verifyHuman()
{
    const enteredCode =
        document
            .getElementById("captchaInput")
            .value
            .trim()
            .toUpperCase();

    const honeypot =
        document
            .getElementById("website")
            .value
            .trim();

    const humanChecked =
        document
            .getElementById("humanCheck")
            .checked;

    const elapsed =
        Date.now() - pageLoadTime;

    if(honeypot !== "")
    {
        showMessage(
            "Bot detected.",
            "red"
        );
        return;
    }

    if(elapsed < 3000)
    {
        showMessage(
            "Please wait a few seconds.",
            "red"
        );
        return;
    }

    if(mouseMoved === false)
    {
        showMessage(
            "Move your mouse first.",
            "red"
        );
        return;
    }

    if(keyboardUsed === false)
    {
        showMessage(
            "Keyboard activity required.",
            "red"
        );
        return;
    }

    if(humanChecked === false)
    {
        showMessage(
            "Check 'I am human'.",
            "red"
        );
        return;
    }

    if(enteredCode !== captcha)
    {
        attempts++;

        showMessage(
            `Invalid captcha (${attempts}/${maxAttempts})`,
            "red"
        );

        generateCaptcha();

        document
            .getElementById("captchaInput")
            .value = "";

        if(attempts >= maxAttempts)
        {
            lockUser();
        }

        return;
    }

    document.getElementById(
        "overlay"
    ).style.display = "none";

    document.getElementById(
        "content"
    ).style.display = "block";

    showMessage(
        "Verification successful.",
        "green"
    );
}

document
    .getElementById("verifyBtn")
    .addEventListener(
        "click",
        verifyHuman
    );

document
    .getElementById("refresh")
    .addEventListener(
        "click",
        generateCaptcha
    );

generateCaptcha();