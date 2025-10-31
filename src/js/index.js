const $d = document;
const selector = (tag) => $d.querySelector(`${tag}`);
const selectorAll = (tag) => $d.querySelectorAll(`${tag}`);
const themeBtn = selector("[theme-btn]");
const pageBody = selector("body");
const deleteChildElements = (parentElement) => {
    let child = parentElement.lastElementChild;
    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }
};
/* themeBtn.addEventListener("click", changeTheme); */
const sanitizeInput = (inputValue) => {
    const div = document.createElement("div");
    div.textContent = inputValue;
    return div.innerHTML;
};

const noImgLink = "https://img.freepik.com/vector-premium/vector-icono-imagen-predeterminado-pagina-imagen-faltante-diseno-sitio-web-o-aplicacion-movil-no-hay-foto-disponible_87543-11093.jpg";
const scannerConfig = {
    fps: 10,
    qrbox: { width: 250, height: 250 },
    formatsToSupport: [
        Html5QrcodeSupportedFormats.QR_CODE,
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.ITF,
        Html5QrcodeSupportedFormats.UPC_A,
        Html5QrcodeSupportedFormats.UPC_E,
        Html5QrcodeSupportedFormats.RSS_14,
        Html5QrcodeSupportedFormats.CODE_39,
        Html5QrcodeSupportedFormats.CODE_93,
        Html5QrcodeSupportedFormats.CODE_128,
        Html5QrcodeSupportedFormats.RSS_EXPANDED,
    ],
};
const html5QrCode = new Html5Qrcode("reader");
const onScanSuccess = (decodedText, decodedResult) => {
    console.log(decodedText);

    let itemSearched;
    selector("selector='scan_'").textContent = `${decodedText}`;
    console.log(`Code matched = ${decodedText}`, decodedResult);
    db.editoriales.forEach((editorial) => {
        editorial.items.forEach((item) => {
            item.ediciones.forEach((edicion) => {
                console.log(edicion);
            });
        });
    });
    html5QrCode.stop();
};
const startScanner = () => {
    html5QrCode.start({ facingMode: "environment" }, scannerConfig, onScanSuccess);
};

const changeTheme = () => {
    const state = pageBody.getAttribute("color-scheme");
    switch (state) {
        case "light":
            pageBody.setAttribute("color-scheme", "dark");
            break;
        case "dark":
            pageBody.setAttribute("color-scheme", "light");

            break;
    }
};
themeBtn.addEventListener("click", changeTheme);

const showContainer = (btn, container) => {
    const state = btn.getAttribute("state");
    const setNewState = () => btn.setAttribute("state", btn.getAttribute("state") === "show" ? "hidde" : "show");

    switch (state) {
        case "hidde":
            setNewState();
            container.setAttribute("show", "true");
            setTimeout(() => {
                container.setAttribute("visible", "true");
            }, 250);
            break;
        case "show":
            setNewState();
            container.setAttribute("visible", "false");
            setTimeout(() => {
                container.setAttribute("show", "false");
            }, 1000);
            break;
    }
};
const menuContainer = selector('[container="menu"]');
const menuBtn = selector('[menu-btn="menu"]');

const userBtn = selector("[menu-btn='user']");
const windowUser = selector("[window='user']");
const windowCode = selector("[window='code']");
const windowSearch = selector("[window='search']");
const windowFind = selector("[window='find']");

const menuBtns = selectorAll("[menu-btn]");
const appWindows = selectorAll("[window]");
menuBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("menu-btn");
        console.log(target);

        console.log(html5QrCode.isScanning);
        if (target !== "menu") {
            if (target !== "code") {
                if (html5QrCode.isScanning === true) {
                    html5QrCode.stop();
                }
            } else {
                startScanner();
            }
            const containerTarget = selector(`[window="${target}"]`);
            menuBtns.forEach((btm) => {
                if (btm.getAttribute("menu-btn") !== "menu") {
                    btm.setAttribute("state", "hidde");
                }
            });
            appWindows.forEach((window) => {
                window.setAttribute("show", "false");
                window.setAttribute("visible", "false");
            });
            setTimeout(() => showContainer(btn, containerTarget), 300);
        } else {
            showContainer(btn, menuContainer);
        }
    });
});

appWindows.forEach((window) => {
    const windowsIsOpen = window.getAttribute("show");
    const currentWindow = window.getAttribute("window");
    if (windowsIsOpen === "true" && currentWindow === "code") {
        startScanner();
    }
});
const imgInputAdd = selector("#input_img_add");
const imgShowAdd = selector("#show_img_add");
imgShowAdd.src = noImgLink;
const imgUploadInputs = selectorAll("[img-upload]").forEach((imgUpload) => {
    const imgContainer = selector(`#show_img_${imgUpload.getAttribute("img-upload")}`);
    imgContainer.src = noImgLink;
    imgUpload.addEventListener("change", (e) => {
        console.log(e);
        const [file] = imgUpload.files;
        if (file) {
            console.log(file);
            imgContainer.src = URL.createObjectURL(file);
        }
    });
});
