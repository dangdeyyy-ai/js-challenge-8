const slides = document.querySelectorAll(".slide");
const backBtn = document.getElementById("back");
const nextBtn = document.getElementById("next");

let current = 0;

function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    showSlide(current);
});

backBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
});

function slide1() {
    const input = document.getElementById("oneInput").value;
    const result = document.getElementById("oneResult");

    if (input === "") {
        result.textContent = "";
    }

    let count = 0;

    const lowerText = input.toLowerCase();

    for (let i = 0; i < lowerText.length; i++) {
        if (lowerText[i] === "d") {
            count++;
        }
    }

    result.textContent = `có "${count}" chữ d trong câu`;
}

function slide2() {
    const input = document.getElementById("twoInput").value;
    const result = document.getElementById("twoResult");

    if (input === "") {
        result.textContent = "";
    }

    let match = input.replace(/u|a|o|i|e/gi, "e").toUpperCase();

    result.textContent = match;
}

function slide3() {
    const input = document.getElementById("threeInput").value;
    const result = document.getElementById("threeResult");

    if (input === "") {
        result.textContent = "";
    }

    let match = input.replace(/e/gi, "we").replace(/i/g, "wi");

    result.textContent = match + " owo";
}

function slide4() {
    const input = document.getElementById("fourInput").value;
    const result = document.getElementById("fourResult");

    if (input === "") {
        result.textContent = "";
    }

    let match = input
        .replace(/[<>"']/g, "")
        .trim()
        .split("/")
        .pop();

    result.textContent = `"${match}"`;
}

function slide5() {
    const input = document.getElementById("fiveInput").value;
    const result = document.getElementById("fiveResult");

    if (input === "") {
        result.textContent = "";
    }

    const match = input.match(/[a-z]/gi);

    result.textContent = match.join("");
}

function slide6() {
    const input = document.getElementById("sixInput").value;
    const result = document.getElementById("sixResult");

    if (input === "") {
        result.textContent = "";
    }

    let match = input.match(/\b\d{2}:\d{2}\b/g);

    result.textContent = match ? JSON.stringify(match) : "[]";
}

function slide7() {
    const input = document.getElementById("sevenInput").value;
    const result = document.getElementById("sevenResult");

    if (input === "") {
        result.textContent = "";
    }

    if (input.match(/\D/g)) {
        result.textContent = "hãy nhập 1 số";
        return;
    }

    result.textContent = input.length % 2 === 0 ? "true" : "false";
}

function slide8() {
    const input = document.getElementById("eightInput").value;
    const result = document.getElementById("eightResult");

    if (input === "") {
        result.textContent = "";
    }

    if (input.match(/\b\d{5}\b/g)) {
        result.textContent = "true";
    } else {
        result.textContent = "false";
    }
}

function slide9() {
    const input = document.getElementById("nineInput").value;
    const result = document.getElementById("nineResult");

    if (input === "") {
        result.textContent = "";
    }

    let match = input.match(/\.jsx?$/gi);

    result.textContent = match ? "true" : "false";
}

function slide10() {
    const input = document.getElementById("tenInput").value;
    const result = document.getElementById("tenResult");

    const match = input.match(/\.(.*)/);

    result.textContent = match ? match[1].length : "0";
}

function slide11() {
    const input = document.getElementById("elevenInput").value;
    const result = document.getElementById("elevenResult");

    const upper = input.match(/[A-Z]/g);
    const lower = input.match(/[a-z]/g);

    result.textContent = upper.join("") + lower.join("");
}

function slide12() {
    const input = document.getElementById("twelveInput").value;
    const result = document.getElementById("twelveResult");

    const match = input.match(/^(\d{4}|\d{6})$/);

    result.textContent = match ? "true" : "false";
}

function slide13() {
    const input = document.getElementById("thirteenInput").value;
    const result = document.getElementById("thirteenResult");

    const text = input.match(/[A-Z]|[a-z]/gi);
    const number = input.match(/\d/g);

    result.textContent = JSON.stringify([
        text.join(""),
        Number(number.join("")),
    ]);
}

function slide14() {
    const input = document.getElementById("fourteenInput").value;
    const result = document.getElementById("fourteenResult");

    const match = input.match(/^[A-Za-z][A-Za-z0-9_]*$/);

    result.textContent = match ? "true" : "false";
}

function slide15() {
    const input = document.getElementById("fifteenInput").value;
    const result = document.getElementById("fifteenResult");

    const match = input.match(/^#[0-9A-Fa-f]{6}$/);

    result.textContent = match ? "true" : "false";
}

function slide16() {
    const input = document.getElementById("sixteenInput").value;
    const result = document.getElementById("sixteenResult");

    const match = input.replace(/([a-z])([A-Z])/g, "$1 $2");

    result.textContent = match;
}

function slide17() {
    const input = document.getElementById("seventeenInput").value;
    const result = document.getElementById("seventeenResult");

    const match = input.match(/[aeiou]/gi);

    result.textContent = match ? match.length : "0";
}

function slide18() {
    const input = document.getElementById("eighteenInput").value;
    const result = document.getElementById("eighteenResult");

    if (input.match(/bomb/gi)) {
        result.textContent = "Duck!!!";
    } else {
        result.textContent = "There is no bomb, relax.";
    }
}

function slide19() {
    const input = document.getElementById("nineteenInput").value;
    const result = document.getElementById("nineteenResult");

    const match = input.replace(/[aeiou]/gi, "");

    result.textContent = match;
}

function slide20() {
    const input = document.getElementById("twentyInput").value;
    const result = document.getElementById("twentyResult");

    const match = input.search(/[aeiou]/gi);

    result.textContent = match;
}

function slide21() {
    const input = document.getElementById("twentyOneInput").value;
    const result = document.getElementById("twentyOneResult");

    const hashes = input.match(/[#]/g);
    const plus = input.match(/[+]/g);

    result.textContent = JSON.stringify([hashes.length, plus.length]);
}

function slide22() {
    const input = document.getElementById("twentyTwoInput").value;
    const result = document.getElementById("twentyTwoResult");

    const match = input.replace(/[a-mA-M]/gi, "0").replace(/[n-nN-Z]/gi, "1");

    result.textContent = match;
}

function slide23() {
    const input = document.getElementById("twentyThreeInput").value;
    const result = document.getElementById("twentyThreeResult");

    const match = input.replace(/\b\w/g, (char) => char.toUpperCase());

    result.textContent = match;
}

function slide24() {
    const input = document.getElementById("twentyFourInput").value;
    const result = document.getElementById("twentyFourResult");

    const match = /[abc]/gi;

    if (!match.test(input)) {
        result.textContent = "null";
        return;
    }

    const regex = input.replace(match, "");

    result.textContent = regex;
}

function slide25() {
    const input = document.getElementById("twentyFiveInput").value;
    const result = document.getElementById("twentyFiveResult");

    const match = input.replace(/([aeiou])/gi, "-$1-");

    result.textContent = match;
}

function slide26() {
    const input = document.getElementById("twentySixInput").value;
    const result = document.getElementById("twentySixResult");

    const match = input
        .replace(/[a]/gi, "1")
        .replace(/[e]/gi, "2")
        .replace(/[i]/gi, "3")
        .replace(/[o]/gi, "4")
        .replace(/[u]/gi, "5");

    result.textContent = match;
}

function slide27() {
    const input = document.getElementById("twentySevenInput").value;
    const result = document.getElementById("twentySevenResult");

    const letter = input.match(/[a-z]/gi);
    const digit = input.match(/\d/g);

    const object = {
        LETTER: letter ? letter.length : 0,
        DIGITS: digit ? digit.length : 0,
    };

    result.textContent = JSON.stringify(object);
}

function slide28() {
    const input = document.getElementById("twentyEightInput").value;
    const result = document.getElementById("twentyEightResult");

    const match = input.match(/\w+ly\b/gi);

    result.textContent = match ? match.length : "0";
}

function slide29() {
    const input = document.getElementById("twentyNineInput").value;
    const result = document.getElementById("twentyNineResult");

    const match = input.match(/^[a-z ]+$/);

    result.textContent = match ? "true" : "false";
}

function slide30() {
    const input = document.getElementById("thirtyInput").value;
    const result = document.getElementById("thirtyResult");

    const onlyLetters = /^[A-Za-z]+$/;

    const onlyDigits = /^\d+$/;

    const object = onlyLetters.test(input) || onlyDigits.test(input);

    result.textContent = object;
}
