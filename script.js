// =========================================================
// ENCRYPTION & DECRYPTION
// MODERN INTERACTIVE JAVASCRIPT
// =========================================================


// =========================================================
// INTERACTIVE PARTICLE NETWORK BACKGROUND
// =========================================================

(function () {

    const canvas = document.getElementById("bgCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width;
    let height;

    let particles = [];

    const mouse = {
        x: null,
        y: null,
        radius: 160
    };


    // Mouse tracking

    window.addEventListener("mousemove", function (event) {

        mouse.x = event.clientX;
        mouse.y = event.clientY;

    });


    window.addEventListener("mouseout", function () {

        mouse.x = null;
        mouse.y = null;

    });


    // Resize canvas

    function resize() {

        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

    }


    // Particle

    class Particle {

        constructor() {

            this.x = Math.random() * width;

            this.y = Math.random() * height;

            this.size =
                Math.random() * 1.8 + 0.5;

            this.vx =
                (Math.random() - 0.5) * 0.3;

            this.vy =
                (Math.random() - 0.5) * 0.3;

            this.opacity =
                Math.random() * 0.45 + 0.08;
        }


        update() {

            this.x += this.vx;
            this.y += this.vy;


            // Bounce

            if (
                this.x < 0 ||
                this.x > width
            ) {

                this.vx *= -1;

            }


            if (
                this.y < 0 ||
                this.y > height
            ) {

                this.vy *= -1;

            }


            // Mouse interaction

            if (
                mouse.x !== null &&
                mouse.y !== null
            ) {

                const dx =
                    this.x - mouse.x;

                const dy =
                    this.y - mouse.y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (
                    distance < mouse.radius &&
                    distance > 0
                ) {

                    const force =
                        (mouse.radius - distance) /
                        mouse.radius;

                    this.x +=
                        dx * force * 0.025;

                    this.y +=
                        dy * force * 0.025;
                }

            }

        }


        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(139, 92, 246, ${this.opacity})`;

            ctx.fill();

        }

    }


    // Initialize particles

    function init() {

        resize();

        const count =
            Math.min(
                Math.floor(
                    (width * height) / 8500
                ),
                140
            );


        particles = [];


        for (
            let i = 0;
            i < count;
            i++
        ) {

            particles.push(
                new Particle()
            );

        }

    }


    // Connect particles

    function connectParticles() {

        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
                let j = i + 1;
                j < particles.length;
                j++
            ) {

                const dx =
                    particles[i].x -
                    particles[j].x;

                const dy =
                    particles[i].y -
                    particles[j].y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (distance < 125) {

                    const opacity =
                        (1 - distance / 125) *
                        0.12;


                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(139, 92, 246, ${opacity})`;

                    ctx.lineWidth = 0.5;

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );

                    ctx.stroke();

                }

            }

        }

    }


    // Animation

    function animate() {

        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        particles.forEach(function (particle) {

            particle.update();
            particle.draw();

        });


        connectParticles();


        requestAnimationFrame(
            animate
        );

    }


    init();

    window.addEventListener(
        "resize",
        init
    );

    animate();

})();


// =========================================================
// SCROLL REVEAL
// =========================================================

const revealObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.1
        }
    );


document
    .querySelectorAll(
        ".reveal, .footer-text"
    )
    .forEach(function (element) {

        revealObserver.observe(
            element
        );

    });


// =========================================================
// SMOOTH SCROLL
// =========================================================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                const target =
                    document.querySelector(
                        link.getAttribute("href")
                    );


                if (target) {

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });


// =========================================================
// MINI DEMO TOGGLE
// =========================================================

function toggleDemo(id, card) {

    const demo =
        document.getElementById(id);


    if (!demo) return;


    const isOpen =
        demo.classList.contains("open");


    document
        .querySelectorAll(".mini-demo")
        .forEach(function (element) {

            element.classList.remove(
                "open"
            );

        });


    document
        .querySelectorAll(".card-cta")
        .forEach(function (element) {

            element.textContent =
                "Click to try it live →";

        });


    if (!isOpen) {

        demo.classList.add("open");


        const cta =
            card.querySelector(
                ".card-cta"
            );


        if (cta) {

            cta.textContent =
                "Click to close ✕";

        }


        setTimeout(
            function () {

                const input =
                    demo.querySelector(
                        ".mini-input"
                    );


                if (input) {
                    input.focus();
                }

            },
            300
        );

    }

}


// =========================================================
// MINI CAESAR ENCRYPTION
// =========================================================

const SHIFT = 7;


function caesarEncrypt(text) {

    return text
        .split("")
        .map(function (character) {

            if (
                /[a-z]/.test(character)
            ) {

                return String.fromCharCode(
                    (
                        character.charCodeAt(0) -
                        97 +
                        SHIFT
                    ) % 26 + 97
                );

            }


            if (
                /[A-Z]/.test(character)
            ) {

                return String.fromCharCode(
                    (
                        character.charCodeAt(0) -
                        65 +
                        SHIFT
                    ) % 26 + 65
                );

            }


            return character;

        })
        .join("");

}


function caesarDecrypt(text) {

    return text
        .split("")
        .map(function (character) {

            if (
                /[a-z]/.test(character)
            ) {

                return String.fromCharCode(
                    (
                        character.charCodeAt(0) -
                        97 -
                        SHIFT +
                        26
                    ) % 26 + 97
                );

            }


            if (
                /[A-Z]/.test(character)
            ) {

                return String.fromCharCode(
                    (
                        character.charCodeAt(0) -
                        65 -
                        SHIFT +
                        26
                    ) % 26 + 65
                );

            }


            return character;

        })
        .join("");

}


// Mini encryption

const miniEncInput =
    document.getElementById(
        "miniEncIn"
    );


const miniEncOutput =
    document.getElementById(
        "miniEncOut"
    );


if (
    miniEncInput &&
    miniEncOutput
) {

    miniEncInput.addEventListener(
        "input",
        function () {

            if (!this.value) {

                miniEncOutput.textContent =
                    "Encrypted text appears here...";

                return;

            }


            miniEncOutput.textContent =
                caesarEncrypt(
                    this.value
                );

        }
    );

}


// Mini decryption

const miniDecInput =
    document.getElementById(
        "miniDecIn"
    );


const miniDecOutput =
    document.getElementById(
        "miniDecOut"
    );


if (
    miniDecInput &&
    miniDecOutput
) {

    miniDecInput.addEventListener(
        "input",
        function () {

            if (!this.value) {

                miniDecOutput.textContent =
                    "Decrypted text appears here...";

                return;

            }


            miniDecOutput.textContent =
                caesarDecrypt(
                    this.value
                );

        }
    );

}


// =========================================================
// AES-256-GCM LIVE DEMO
// =========================================================

let mode = "encrypt";


// =========================================================
// CHANGE MODE
// =========================================================

function setMode(newMode) {

    mode = newMode;


    const encButton =
        document.getElementById(
            "modeEnc"
        );


    const decButton =
        document.getElementById(
            "modeDec"
        );


    const actionButton =
        document.getElementById(
            "actBtn"
        );


    const label =
        document.getElementById(
            "msgLabel"
        );


    const input =
        document.getElementById(
            "demoIn"
        );


    if (
        !encButton ||
        !decButton ||
        !actionButton ||
        !label ||
        !input
    ) {
        return;
    }


    encButton.className =
        "mode-btn" +
        (
            newMode === "encrypt"
                ? " active"
                : ""
        );


    decButton.className =
        "mode-btn" +
        (
            newMode === "decrypt"
                ? " active"
                : ""
        );


    actionButton.innerHTML =
        newMode === "encrypt"
            ? "🔒 Encrypt"
            : "🔓 Decrypt";


    label.textContent =
        newMode === "encrypt"
            ? "YOUR SECRET MESSAGE"
            : "ENCRYPTED TEXT";


    input.placeholder =
        newMode === "encrypt"
            ? "Type your secret message..."
            : "Paste encrypted text here...";

}


// =========================================================
// DERIVE AES KEY USING PBKDF2
// =========================================================

async function deriveKey(
    password,
    salt
) {

    const encoder =
        new TextEncoder();


    const passwordKey =
        await crypto.subtle.importKey(
            "raw",
            encoder.encode(password),
            "PBKDF2",
            false,
            ["deriveKey"]
        );


    return crypto.subtle.deriveKey(

        {
            name: "PBKDF2",

            salt: salt,

            iterations: 100000,

            hash: "SHA-256"
        },

        passwordKey,

        {
            name: "AES-GCM",

            length: 256
        },

        false,

        [
            "encrypt",
            "decrypt"
        ]

    );

}


// =========================================================
// ARRAY BUFFER → BASE64
// =========================================================

function arrayBufferToBase64(buffer) {

    const bytes =
        new Uint8Array(buffer);

    let binary = "";


    for (
        let i = 0;
        i < bytes.length;
        i++
    ) {

        binary +=
            String.fromCharCode(
                bytes[i]
            );

    }


    return btoa(binary);

}


// =========================================================
// BASE64 → UINT8ARRAY
// =========================================================

function base64ToUint8Array(base64) {

    const binary =
        atob(base64);

    const bytes =
        new Uint8Array(
            binary.length
        );


    for (
        let i = 0;
        i < binary.length;
        i++
    ) {

        bytes[i] =
            binary.charCodeAt(i);

    }


    return bytes;

}


// =========================================================
// MAIN ENCRYPT / DECRYPT FUNCTION
// =========================================================

async function demoAction() {

    const input =
        document.getElementById(
            "demoIn"
        );


    const keyInput =
        document.getElementById(
            "demoKey"
        );


    const output =
        document.getElementById(
            "demoOut"
        );


    if (
        !input ||
        !keyInput ||
        !output
    ) {
        return;
    }


    const text =
        input.value.trim();


    const password =
        keyInput.value;


    // Validation

    if (
        !text ||
        !password
    ) {

        output.innerHTML = `

            <span class="output-tag">
                ERROR
            </span>

            <span style="color:#fb7185">
                Enter both message and key.
            </span>

        `;

        return;

    }


    // =====================================================
    // ENCRYPTION
    // =====================================================

    if (
        mode === "encrypt"
    ) {

        try {

            output.innerHTML = `

                <span class="output-tag">
                    PROCESSING
                </span>

                <span style="color:#a78bfa">
                    Encrypting...
                </span>

            `;


            // Random salt

            const salt =
                crypto.getRandomValues(
                    new Uint8Array(16)
                );


            // Random initialization vector

            const iv =
                crypto.getRandomValues(
                    new Uint8Array(12)
                );


            // Generate AES key

            const key =
                await deriveKey(
                    password,
                    salt
                );


            // Encrypt

            const encrypted =
                await crypto.subtle.encrypt(

                    {
                        name: "AES-GCM",

                        iv: iv
                    },

                    key,

                    new TextEncoder().encode(
                        text
                    )

                );


            /*
                Stored format:

                [16 bytes salt]
                [12 bytes IV]
                [encrypted data]
            */

            const encryptedBytes =
                new Uint8Array(
                    encrypted
                );


            const combined =
                new Uint8Array(
                    28 +
                    encryptedBytes.length
                );


            combined.set(
                salt,
                0
            );


            combined.set(
                iv,
                16
            );


            combined.set(
                encryptedBytes,
                28
            );


            const result =
                arrayBufferToBase64(
                    combined
                );


            output.innerHTML = `

                <span class="output-tag">
                    ENCRYPTED
                </span>

                <span style="color:#34d399">
                    ${result}
                </span>

            `;

        }

        catch (error) {

            output.innerHTML = `

                <span class="output-tag">
                    ERROR
                </span>

                <span style="color:#fb7185">
                    ${error.message}
                </span>

            `;

        }

    }


    // =====================================================
    // DECRYPTION
    // =====================================================

    else {

        try {

            output.innerHTML = `

                <span class="output-tag">
                    PROCESSING
                </span>

                <span style="color:#a78bfa">
                    Decrypting...
                </span>

            `;


            // Convert Base64

            const combined =
                base64ToUint8Array(
                    text
                );


            // Validate data length

            if (
                combined.length < 29
            ) {

                throw new Error(
                    "Invalid encrypted data."
                );

            }


            // Extract salt

            const salt =
                combined.slice(
                    0,
                    16
                );


            // Extract IV

            const iv =
                combined.slice(
                    16,
                    28
                );


            // Extract encrypted content

            const encryptedData =
                combined.slice(
                    28
                );


            // Derive same AES key

            const key =
                await deriveKey(
                    password,
                    salt
                );


            // Decrypt

            const decrypted =
                await crypto.subtle.decrypt(

                    {
                        name: "AES-GCM",

                        iv: iv
                    },

                    key,

                    encryptedData

                );


            const originalText =
                new TextDecoder().decode(
                    decrypted
                );


            output.innerHTML = `

                <span class="output-tag">
                    DECRYPTED
                </span>

                <span style="color:#34d399">
                    ${escapeHTML(
                        originalText
                    )}
                </span>

            `;

        }

        catch (error) {

            output.innerHTML = `

                <span class="output-tag">
                    ERROR
                </span>

                <span style="color:#fb7185">
                    Wrong key or corrupted encrypted data.
                </span>

            `;

        }

    }

}


// =========================================================
// BASIC HTML ESCAPE
// =========================================================

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}


// =========================================================
// CLEAR DEMO
// =========================================================

function demoClear() {

    const input =
        document.getElementById(
            "demoIn"
        );


    const key =
        document.getElementById(
            "demoKey"
        );


    const output =
        document.getElementById(
            "demoOut"
        );


    if (input) {
        input.value = "";
    }


    if (key) {
        key.value = "";
    }


    if (output) {

        output.innerHTML = `

            <span class="output-tag">
                OUTPUT
            </span>

            <span class="output-placeholder">
                Result appears here...
            </span>

        `;

    }

}


// =========================================================
// COPY OUTPUT
// =========================================================

function copyOut() {

    const output =
        document.getElementById(
            "demoOut"
        );


    if (!output) return;


    const tag =
        output.querySelector(
            ".output-tag"
        );


    let text =
        output.innerText;


    if (tag) {

        text =
            text
                .replace(
                    tag.innerText,
                    ""
                )
                .trim();

    }


    if (
        !text ||
        text === "Result appears here..."
    ) {
        return;
    }


    navigator.clipboard
        .writeText(text)
        .then(function () {

            const toast =
                document.getElementById(
                    "toast"
                );


            if (!toast) return;


            toast.classList.add(
                "show"
            );


            setTimeout(
                function () {

                    toast.classList.remove(
                        "show"
                    );

                },
                2000
            );

        })

        .catch(function () {

            alert(
                "Unable to copy. Please copy the text manually."
            );

        });

}