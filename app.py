from flask import Flask, render_template, request, jsonify
from datetime import date, timedelta
import os

app = Flask(__name__)

SUBJECTS = ["Mathematics", "Computer Science", "Database", "Web Technology", "English"]

def planner_reply(message):
    q = message.lower()
    if "10-day" in q or "10 day" in q or "10 ದಿನ" in q:
        return ("Here is a simple 10-day VTU revision plan:\n"
                "Day 1: List your subjects and identify difficult topics.\n"
                "Day 2: Subject 1 – revise concepts and solve examples.\n"
                "Day 3: Subject 2 – revise concepts and solve examples.\n"
                "Day 4: Subject 3 – revise concepts and solve examples.\n"
                "Day 5: Subject 4 – revise concepts and solve examples.\n"
                "Day 6: Subject 5 – revise key concepts.\n"
                "Day 7: Practice previous question papers.\n"
                "Day 8: Focus on weak topics and important questions.\n"
                "Day 9: Take a timed mock test and review mistakes.\n"
                "Day 10: Light revision, formulas, definitions and rest.\n"
                "Adjust the subjects and time according to your syllabus and exam dates.")
    if any(word in q for word in ["kannada", "ಕನ್ನಡ"]):
        return ("ಕನ್ನಡದಲ್ಲಿ ಓದುವ ಸಲಹೆ:\n"
                "1. ಒಂದು topic ಅನ್ನು ಸಣ್ಣ ಭಾಗಗಳಾಗಿ ಓದಿ.\n"
                "2. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನಿಮ್ಮದೇ ಪದಗಳಲ್ಲಿ ಬರೆಯಿರಿ.\n"
                "3. ಪುಸ್ತಕ ಮುಚ್ಚಿ ನೆನಪಿನಿಂದ ವಿವರಿಸಲು ಪ್ರಯತ್ನಿಸಿ.\n"
                "4. ಹಿಂದಿನ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳಿಂದ ಅಭ್ಯಾಸ ಮಾಡಿ.\n"
                "5. ಮಧ್ಯೆ ಚಿಕ್ಕ ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳಿ.")
    if any(word in q for word in ["focus", "concentrate", "ಏಕಾಗ್ರತೆ"]):
        return ("Try a simple focus routine: choose one small task, study for 25 minutes, "
                "take a 5-minute break, then repeat. Keep notifications away and record "
                "what you completed. Take a longer break after several rounds.")
    if any(word in q for word in ["weak", "difficult", "ಕಷ್ಟ"]):
        return ("Weak-topic method: write the topic name, rate your confidence from 1–5, "
                "review the basic concept, solve two examples, then try a question without notes. "
                "Revisit it tomorrow.")
    return ("Let's make a practical study plan. Tell me your subjects, exam dates, and the topics "
            "you find difficult. I can help organize revision, practice, and breaks. "
            "You can also ask for a 10-day VTU exam plan.")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    if not message:
        return jsonify({"reply": "Please type a study question first."}), 400
    return jsonify({"reply": planner_reply(message)})

if __name__ == "__main__":
    app.run(debug=True)
