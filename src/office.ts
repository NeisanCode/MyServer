async function handleFormSubmit(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    let formdata = new FormData(form);
    try {
        let req = await fetch(`/my-files`, {
            method: "POST",
            body: formdata,
        });
        if (req.ok) {
            await updateFiles(req);
        }
    } catch (error) {
        console.error("Erreur: ", error);
    }
}
async function updateFiles(req?: Response) {
    if (!req) req = await fetch(`/my-files`);
    let files: string[] = await req.json();
    listFile.innerHTML = files
        .map((file) => `<li><a href='/file/${file}'>${file}</a></li>`)
        .join("");
}
async function handlerCleaning() {
    await fetch(`/clear-files`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ confirm: "del" }),
    });
}

function showDiv(advertise: HTMLElement, display: string) {
    advertise.style.display = display;
}

const listFile = el(".list-files");
const form = el(".form-container");
const file = document.getElementById("file") as HTMLInputElement;
const text = document.getElementById("text") as HTMLParagraphElement;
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
