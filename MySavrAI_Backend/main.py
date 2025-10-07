from expense_manager import create_user, add_expense, add_money, get_monthly_summary, show_categories
from mysavrai_chatbot import human_like_chat

# -------------------------
# Input Validators
# -------------------------
def input_number(prompt, min_val=None, max_val=None):
    while True:
        try:
            value = float(input(prompt))
            if min_val is not None and value < min_val:
                print(f"⚠️ Value must be at least {min_val}. Try again.")
                continue
            if max_val is not None and value > max_val:
                print(f"⚠️ Value must be at most {max_val}. Try again.")
                continue
            return value
        except ValueError:
            print("⚠️ Invalid input! Please enter a number.")

def input_text(prompt, allow_space=True):
    while True:
        value = input(prompt).strip()
        if allow_space:
            if not all(char.isalpha() or char.isspace() for char in value) or value == "":
                print("⚠️ Invalid input! Please enter text only.")
                continue
        else:
            if not value.isalpha():
                print("⚠️ Invalid input! Please enter text only.")
                continue
        return value

# -------------------------
# Main Program
# -------------------------
def main():
    print("---- MySavrAI Test ----")
    name = input_text("Enter your name: ")
    profession = input_text("Enter your profession: ")
    income = input_number("Enter your monthly income (₹): ", min_val=0)

    print(create_user(name, profession, income))

    while True:
        print("\nOptions:")
        print("1️⃣ Add expense")
        print("2️⃣ Analyze purchase")
        print("3️⃣ View summary")
        print("4️⃣ Add money")
        print("5️⃣ Exit")

        choice = input("Choose: ").strip()

        if choice == "1":
            # Show category list
            categories = show_categories()
            while True:
                print("\nSelect category:")
                for num, cat in categories.items():
                    print(f"{num}. {cat}")
                cat_choice = input("Enter category number: ").strip()
                if cat_choice not in categories:
                    print("⚠️ Invalid choice! Please select a number from the list.")
                    continue
                category = categories[cat_choice]
                break

            amount = input_number("Amount: ₹", min_val=0)
            add_expense(name, category, amount)
            print(f"✅ Data updated successfully for {name}!")

        elif choice == "2":
            # Human-like AI Chat
            human_like_chat(name)

        elif choice == "3":
            summary = get_monthly_summary(name)
            print(summary)

        elif choice == "4":
            amount = input_number("Enter amount to add to your account: ₹", min_val=0)
            source = input_text("Where is this money from? (e.g., salary, gift, bonus, side-job, other): ", allow_space=True)
            print(add_money(name, amount, source))

        elif choice == "5":
            print("👋 Goodbye! Stay financially smart!")
            break

        else:
            print("⚠️ Invalid choice! Please select a valid option (1-5).")

if __name__ == "__main__":
    main()
