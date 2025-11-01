from flask import Flask, render_template, request
import requests

app = Flask(__name__)

# URL of FastAPI backend
FASTAPI_URL = "http://127.0.0.1:8000/parse_errors"

@app.route("/", methods=["GET", "POST"])
def index():
    result = None
    log_text = ""

    if request.method == "POST":
        log_text = request.form["log_text"]

        if log_text.strip():
            try:
                # Send request to FastAPI backend
                response = requests.post(FASTAPI_URL, json={"log_text": log_text})
                
                # Check if FastAPI returned a valid JSON response
                if response.status_code == 200:
                    result = response.json()
                else:
                    result = {"message": "⚠️ Error: FastAPI backend returned an unexpected response."}
            
            except requests.exceptions.RequestException as e:
                result = {"message": f"⚠️ Error: Unable to reach FastAPI backend. {str(e)}"}

    return render_template("index.html", result=result, log_text=log_text)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
