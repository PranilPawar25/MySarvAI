from transformers import pipeline
import time
import math

print("Loading MySavrAI’s emotional brain... please wait 🧠")
sentiment_model = pipeline("sentiment-analysis")

def mysavrai_advice(item, price, income, savings, reason):
    print("\nAnalyzing your situation...\n")
    time.sleep(1.5)

    # --- Emotional Analysis ---
    emotion = sentiment_model(reason)[0]['label']

    # --- Financial Logic ---
    # Assume basic monthly living expenses = 60% of income
    expenses = income * 0.6
    available_money = income - (expenses + savings)

    # Safety target: recommend user have at least 3x price in total savings before buying
    target_savings = price * 0.5 if price < income else price
    monthly_saving_capacity = max(1000, income * 0.2)
    months_needed = max(1, math.ceil((target_savings - savings) / monthly_saving_capacity))

    affordability = (price / income) * 100

    # Logical Evaluation
    if affordability < 20:
        logic_msg = "Your finances are in a comfortable range for this purchase."
    elif affordability < 40:
        logic_msg = "You can manage this with slight planning."
    elif affordability < 70:
        logic_msg = "This might stretch your budget. A bit of delay can make it easier."
    else:
        logic_msg = "This seems financially risky at the moment."

    # --- Emotional Reflection ---
    if emotion == "POSITIVE":
        emotional_response = f"I sense enthusiasm about buying the {item}. Let’s make sure your decision stays both exciting and wise. 🌱"
    elif emotion == "NEGATIVE":
        emotional_response = f"I sense some pressure or hesitation in your words about the {item}. It’s okay to pause — clarity saves money. 💭"
    else:
        emotional_response = f"You seem calm and logical about this decision — that’s great. 🧘"

    # --- Advisor’s Insight ---
    if affordability > 70:
        suggestion = (
            f"📉 My advice: Hold off for now. You should ideally have **₹{int(target_savings):,}** in savings "
            f"before buying the {item}. Based on your income, that may take around **{months_needed} months** "
            f"if you save ₹{int(monthly_saving_capacity):,} each month.\n\n"
            f"💡 Focus on reducing extra expenses (like entertainment or subscriptions) until then."
        )
    elif affordability > 40:
        suggestion = (
            f"💡 You’re close! Build your savings to around **₹{int(target_savings):,}**, "
            f"which may take about **{months_needed} months**. "
            f"Then your purchase will feel stress-free. 🎯"
        )
    elif affordability > 20:
        suggestion = (
            f"✅ This is manageable. Just ensure you keep your emergency fund above **₹{int(income * 0.5):,}** "
            f"and avoid impulse buys this month."
        )
    else:
        suggestion = (
            f"💰 Perfect timing! You can buy the {item} comfortably and still maintain your financial balance. 👍"
        )

    # --- Polished Advisor Response ---
    final_message = f"""
──────────────────────────────────────────────
💬 **MySavrAI — Your Personal Financial Guide**

🛍️ **Purchase:** {item}
💸 **Price:** ₹{price:,.0f}
💰 **Monthly Income:** ₹{income:,.0f}
💵 **Current Savings:** ₹{savings:,.0f}
📦 **Estimated Living Expenses:** ₹{expenses:,.0f}

──────────────────────────────────────────────
🧠 **Logical Perspective:**
{logic_msg}

❤️ **Emotional Reflection:**
{emotional_response}

🌍 **Advisor’s Insight:**
{suggestion}

──────────────────────────────────────────────
✨ Remember: Smart spending isn’t about restriction — it’s about direction.  
Your peace is your biggest profit. 💙
──────────────────────────────────────────────
"""
    return final_message


# --- Test the AI ---
print("\n---- MySavrAI Test ----")
item = input("What do you want to buy? ")
price = float(input("What is the price (₹)? "))
income = float(input("Your monthly income (₹)? "))
savings = float(input("Your monthly savings (₹)? "))
reason = input("Why do you want to buy this item? ")

print(mysavrai_advice(item, price, income, savings, reason))
