import json
import os

DATA_FILE = "data/users.json"


# -------------------------------
# Basic File & Data Management
# -------------------------------
def load_data():
    if not os.path.exists(DATA_FILE):
        os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
        with open(DATA_FILE, "w") as f:
            json.dump({}, f)
        return {}

    if os.path.getsize(DATA_FILE) == 0:
        with open(DATA_FILE, "w") as f:
            json.dump({}, f)
        return {}

    with open(DATA_FILE, "r") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            print("⚠️ users.json file was corrupted — resetting it.")
            with open(DATA_FILE, "w") as fw:
                json.dump({}, fw)
            return {}


def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=4)


# -------------------------------
# User Management
# -------------------------------
def create_user(name, profession, income):
    data = load_data()
    if name in data:
        print(f"Welcome back, {name}! 👋")
        return

    data[name] = {
        "profession": profession,
        "income": income,
        "expenses": {},
        "savings": 0,
        "chat_history": []
    }

    save_data(data)
    print(f"✅ User profile for {name} created successfully!")


def get_user(name):
    data = load_data()
    return data.get(name, None)


def update_user(name, updated_info):
    data = load_data()
    if name not in data:
        print(f"⚠️ No user found with name {name}")
        return

    data[name].update(updated_info)
    save_data(data)
    print(f"✅ Data updated successfully for {name}!")


# -------------------------------
# Chat Logging (Memory)
# -------------------------------
def log_conversation(name, user_message, bot_response):
    """Store chat history for each user so AI can recall past context."""
    data = load_data()

    if name not in data:
        print(f"⚠️ User {name} not found — cannot log conversation.")
        return

    if "chat_history" not in data[name]:
        data[name]["chat_history"] = []

    data[name]["chat_history"].append({
        "user": user_message,
        "bot": bot_response
    })

    # Keep only last 50 messages
    if len(data[name]["chat_history"]) > 50:
        data[name]["chat_history"] = data[name]["chat_history"][-50:]

    save_data(data)
    print(f"💬 Conversation logged for {name}.")
