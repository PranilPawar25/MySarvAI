import json
from datetime import datetime

DATA_FILE = "database.json"

CATEGORIES = [
    "home", "grocery", "bills", "health", "other", "car", "clothes",
    "communication", "eating out", "entertainment", "food", "sports",
    "pets", "taxi", "transport", "toiletry"
]

# -------------------------
# Helper functions
# -------------------------
def load_data():
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except (FileNotFoundError, json.decoder.JSONDecodeError):
        return {}

def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=4)

# -------------------------
# Show categories
# -------------------------
def show_categories():
    """Return categories as a numbered list"""
    return {str(i+1): cat for i, cat in enumerate(CATEGORIES)}

# -------------------------
# Create user
# -------------------------
def create_user(name, profession, income):
    data = load_data()
    if name not in data:
        data[name] = {
            "profession": profession,
            "income": float(income),
            "expenses": [],
            "added_money": [],
        }
        save_data(data)
        return f"✅ User profile for {name} created successfully!"
    else:
        return f"⚠️ User {name} already exists."

# -------------------------
# Add expense
# -------------------------
def add_expense(name, category_type, amount, item_name=None, reason=None):
    data = load_data()
    if name not in data:
        return f"⚠️ User {name} not found."
    
    entry = {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "category_type": category_type,
        "amount": float(amount),
        "item_name": item_name if item_name else "",
        "reason": reason if reason else ""
    }

    data[name]["expenses"].append(entry)
    save_data(data)
    return f"✅ Added ₹{amount} to '{category_type}' for {name}."

# -------------------------
# Add money
# -------------------------
def add_money(name, amount, source):
    data = load_data()
    if name not in data:
        return f"⚠️ User {name} not found."
    entry = {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "amount": float(amount),
        "source": source
    }
    data[name]["added_money"].append(entry)
    data[name]["income"] += float(amount)
    save_data(data)
    return f"💰 ₹{amount} added to {name}'s account from '{source}'. Total income now: ₹{data[name]['income']:.0f}"

# -------------------------
# Get monthly summary
# -------------------------
def get_monthly_summary(name, month=None, return_dict=False):
    data = load_data()
    if name not in data:
        return None
    now = datetime.now()
    month = month if month else now.strftime("%Y-%m")
    expenses = [e for e in data[name]["expenses"] if e["date"].startswith(month)]
    total_spent = sum(e["amount"] for e in expenses)
    saved = data[name]["income"] - total_spent
    summary = {
        "income": data[name]["income"],
        "spent": total_spent,
        "saved": saved,
        "expenses": {e["category_type"]: e["amount"] for e in expenses}
    }
    if return_dict:
        return summary
    return f"📅 Summary for {month}\nTotal Income: ₹{summary['income']}\nTotal Expenses: ₹{summary['spent']}\nEstimated Savings: ₹{summary['saved']}"

# -------------------------
# Get full expense log
# -------------------------
def get_expenses_log(name):
    data = load_data()
    if name not in data:
        return []
    return data[name]["expenses"]
