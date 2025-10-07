import time
from expense_manager import get_monthly_summary, add_expense, get_expenses_log
from datetime import datetime

# Typing simulation
def type_packet(text, delay=0.03):
    for char in text:
        print(char, end='', flush=True)
        time.sleep(delay)
    print()

def send_packets(packets):
    for pkt in packets:
        type_packet(pkt)
        time.sleep(0.5)

# Main chatbot function
def human_like_chat(name):
    send_packets([f"Hi {name}! I’m MySavrAI, your personal financial advisor. 😊",
                  "Let’s go step by step for your purchase."])

    # Step 1: Ask what to buy
    item_name = input("What do you want to buy? ")

    # Step 2: Ask price
    price = float(input(f"What is the price of {item_name}? ₹"))

    # Step 3: Ask reason
    reason = input("Why do you want this item? ")

    # Step 4: Ask Need or Want
    category_type = input("Is this a Need or a Want? ").strip().lower()

    # Step 5: Get monthly summary & past spending
    summary = get_monthly_summary(name, return_dict=True)
    total_income = summary["income"]
    total_expenses = summary["spent"]
    total_savings = summary["saved"]
    expenses_log = get_expenses_log(name)

    # Step 6: AI Analysis
    packets = []
    packets.append(f"Analyzing your purchase of {item_name}...")

    # Emotional Insight
    packets.append(f"❤️ Emotional Insight: I sense your excitement about buying {item_name}. It's great to have motivation!")

    # Logical Insight
    if category_type == "need":
        packets.append(f"🧠 Logical Insight: As this is a Need, it makes sense to buy, but let's check your budget.")
        if total_expenses + price > total_income * 0.5:
            packets.append(f"⚠️ This purchase may put your Needs budget at risk.")
        else:
            packets.append("✅ You have enough budget for this Need.")
    else:
        packets.append(f"🧠 Logical Insight: Since this is a Want, let's see if it's really important.")
        if total_expenses + price > total_income * 0.3:
            packets.append("⚠️ Buying now may exceed your Wants budget. Consider saving or waiting.")
        else:
            packets.append("✅ This Want fits in your current budget, but think about your savings.")

    # Analytical / Past Behavior
    if expenses_log:
        packets.append("📊 Analytical Insight: Reviewing your past purchases...")
        recent_expenses = [e for e in expenses_log if e['category_type'] == category_type]
        if recent_expenses:
            last_item = recent_expenses[-1]
            packets.append(f"Last month, you spent ₹{last_item['amount']} on {last_item['item_name']}.")
    else:
        packets.append("📊 Analytical Insight: You haven’t spent in this category recently.")

    # Smart Suggestion
    if category_type == "want" and total_expenses + price > total_income * 0.3:
        packets.append(f"💡 Suggestion: You might save for a few weeks or consider a cheaper alternative.")
    else:
        packets.append("💡 Suggestion: You can safely proceed with this purchase.")

    # Tip
    packets.append("📚 Tip: Following the 50-30-20 rule helps balance Needs, Wants, and Savings.")

    # Ask interactive follow-up
    packets.append("Do you want me to suggest a cheaper alternative or a savings plan for this purchase? (yes/no)")

    # Send packets
    send_packets(packets)

    # Handle follow-up
    follow_up = input().strip().lower()
    if follow_up == "yes":
        weeks_to_save = max(0, (price - total_savings) / (total_income * 0.2 / 4))
        send_packets([f"💡 Savings Plan: You can save ₹{total_income*0.2/4:.0f} per week, so it will take approximately {int(weeks_to_save)} weeks to afford this purchase safely."])
    else:
        send_packets(["👍 Alright! Just remember to keep an eye on your budget and savings."])

    # Optionally, store this purchase in expenses_log
    add_expense(name, category_type, price, item_name, reason)
