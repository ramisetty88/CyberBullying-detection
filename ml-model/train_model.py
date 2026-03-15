# ================================
# Train Cyberbullying Model
# ================================

import pandas as pd
import re
import nltk
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.metrics import accuracy_score

from nltk.corpus import stopwords

nltk.download("stopwords")

stop_words=set(stopwords.words("english"))

# ================================
# Load Dataset
# ================================

data=pd.read_csv(r"C:\Users\welcome\Downloads\labeled_data.csv")

# convert labels
data["label"]=data["class"].apply(lambda x:0 if x==2 else 1)

data=data.rename(columns={"tweet":"text"})

data=data[["text","label"]]

# ================================
# Clean Text
# ================================

def clean_text(text):

    text=text.lower()

    text=re.sub(r"http\S+","",text)

    text=re.sub(r"[^a-zA-Z]"," ",text)

    words=text.split()

    words=[w for w in words if w not in stop_words]

    return " ".join(words)

data["clean_text"]=data["text"].apply(clean_text)

# ================================
# Train Test Split
# ================================

X_train,X_test,y_train,y_test=train_test_split(
data["clean_text"],
data["label"],
test_size=0.2,
random_state=42
)

# ================================
# TFIDF
# ================================

vectorizer=TfidfVectorizer(
max_features=20000,
ngram_range=(1,3)
)

X_train_vec=vectorizer.fit_transform(X_train)
X_test_vec=vectorizer.transform(X_test)

# ================================
# Train Model
# ================================

model=LinearSVC()

model.fit(X_train_vec,y_train)

pred=model.predict(X_test_vec)

print("Accuracy:",accuracy_score(y_test,pred))

# ================================
# Save Model
# ================================

joblib.dump(model,"cyber_model.pkl")
joblib.dump(vectorizer,"tfidf.pkl")

print("Model saved successfully")