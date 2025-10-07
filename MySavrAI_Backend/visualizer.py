import matplotlib.pyplot as plt
from database import get_user
from collections import defaultdict

def plot_expense_distribution(user):
    user_data = get_user(user)
    if not user_data:
        print("⚠️ No user found.")
        return

    category_sums = defaultdict(int)
    for e in user_data["expenses"]:
        category_sums[e["category"]] += e["amount"]

    labels = list(category_sums.keys())
    values = list(category_sums.values())

    plt.figure(figsize=(6,6))
    plt.pie(values, labels=labels, autopct="%1.1f%%", startangle=90)
    plt.title(f"{user}'s Expense Distribution")
    plt.show()
