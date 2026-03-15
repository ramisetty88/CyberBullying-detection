from flask import Flask,request,jsonify
from flask_cors import CORS
import joblib
import re
import nltk

from nltk.corpus import stopwords

nltk.download("stopwords")

app = Flask(__name__)
CORS(app)

stop_words=set(stopwords.words("english"))

model=joblib.load("cyber_model.pkl")
vectorizer=joblib.load("tfidf.pkl")

def clean_text(text):

    text=text.lower()
    text=re.sub(r"[^a-zA-Z]"," ",text)

    words=text.split()
    words=[w for w in words if w not in stop_words]

    return " ".join(words)

@app.route("/predict",methods=["POST"])
def predict():

    data=request.json
    text=data["text"]

    cleaned=clean_text(text)

    vector=vectorizer.transform([cleaned])

    pred=model.predict(vector)[0]

    score=model.decision_function(vector)[0]

    risk=int(abs(score)*10)

    label="Cyberbullying" if pred==1 else "Safe"

    return jsonify({
        "prediction":label,
        "risk":risk
    })

if __name__=="__main__":
    app.run(port=5000)