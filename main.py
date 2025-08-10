import mimetypes
import os
from pathlib import Path
from flask import Flask, jsonify, render_template, send_file, send_from_directory, abort
from flask import request

app = Flask(__name__)
UPLOAD_FOLDER = Path("uploads")
UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
ROOT_PATH = Path.home().resolve()


@app.route("/", methods=["GET", "POST"])
def home():
    return render_template("home.html")


def secure_path(device_path: str):
    try:
        path = (ROOT_PATH / device_path).resolve()
        if not str(path).startswith(str(ROOT_PATH)):
            raise ValueError("Access interdit")
        return path
    except:
        abort(403)


@app.route("/explore")
def explore():
    device_path = request.args.get("path", "")
    current_path = secure_path(device_path)
    if not current_path.is_dir():
        mime_type, _ = mimetypes.guess_type(current_path)
        if mime_type and mime_type.startswith(("image", "text", "application/pdf")):
            return send_file(current_path, mime_type=mime_type)

        return send_file(
            current_path,
            mimetype=mime_type or "application/octet-stream",
            as_attachment=True,
        )

    items = list(current_path.iterdir())
    files = [f for f in items if f.is_file()]
    folders = [f for f in items if f.is_dir()]
    parent = (
        str(current_path.relative_to(ROOT_PATH).parent)
        if current_path != ROOT_PATH
        else None
    )
    return render_template("mobile.html", folders=folders, files=files, parent=parent)


@app.route("/mobile-page")
def mobile_page():
    return explore()


@app.route("/office-page")
def office():
    return render_template("office.html")


@app.route("/my-files", methods=["GET", "POST"])
def list_file():
    if request.method == "POST" and "file" in request.files:
        file = request.files["file"]
        file.save(UPLOAD_FOLDER / file.filename)
    files = [f.name for f in UPLOAD_FOLDER.iterdir()]
    return jsonify(files)


@app.route("/file/<filename>")
def show_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


@app.route("/clear-files", methods=["POST"])
def clear_files():
    confirm = request.get_json()
    if confirm["confirm"] == "del" and len(list(UPLOAD_FOLDER.iterdir())) != 0:
        for file in UPLOAD_FOLDER.iterdir():
            os.remove(file)
        return jsonify({"message": "clear"}), 200
    return jsonify({"message": "empty"}), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True, port=5000)
