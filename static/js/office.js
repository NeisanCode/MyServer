"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function handleFormSubmit(e) {
    return __awaiter(this, void 0, void 0, function* () {
        e.preventDefault();
        const form = e.target;
        let formdata = new FormData(form);
        try {
            let req = yield fetch(`/my-files`, {
                method: "POST",
                body: formdata,
            });
            if (req.ok) {
                yield updateFiles(req);
            }
        }
        catch (error) {
            console.error("Erreur: ", error);
        }
    });
}
function updateFiles(req) {
    return __awaiter(this, void 0, void 0, function* () {
        if (!req)
            req = yield fetch(`/my-files`);
        let files = yield req.json();
        listFile.innerHTML = files
            .map((file) => `<li><a href='/file/${file}'>${file}</a></li>`)
            .join("");
    });
}
function handlerCleaning() {
    return __awaiter(this, void 0, void 0, function* () {
        yield fetch(`/clear-files`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ confirm: "del" }),
        });
    });
}
function showDiv(advertise, display) {
    advertise.style.display = display;
}
const listFile = el(".list-files");
const form = el(".form-container");
const file = document.getElementById("file");
const text = document.getElementById("text");
const advertise = el(".alert");
const clear = el(".clear");
const del = el(".del");
const cancel = el(".cancel");
form.addEventListener("submit", handleFormSubmit);
updateFiles();
file.addEventListener("input", () => (text.textContent = file.value));
clear.addEventListener("click", () => handlerCleaning());
cancel.addEventListener("click", () => showDiv(advertise, "none"));
del.addEventListener("click", () => showDiv(advertise, "flex"));
