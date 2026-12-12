# first_aid.py
# Beginner Level Python Backend

class Person:

    def __init__(self):

        self.name = ""
        self.age = 0

    def get_details(self, name, age):

        self.name = name
        self.age = age


class FirstAid(Person):      # Inheritance

    def __init__(self):

        Person.__init__(self)

        self.__first_aid = {

            "Burn": [
                "Cool the burn with running water for 20 minutes.",
                "Cover with a clean cloth.",
                "Do not apply toothpaste or ice."
            ],

            "Cut": [
                "Wash the wound with clean water.",
                "Apply pressure to stop bleeding.",
                "Cover with a bandage."
            ],

            "Fever": [
                "Drink plenty of water.",
                "Take proper rest.",
                "Visit a doctor if fever is very high."
            ],

            "Snake Bite": [
                "Keep the person calm.",
                "Do not suck the venom.",
                "Go to the nearest hospital immediately."
            ],

            "Choking": [
                "Encourage coughing.",
                "Call emergency services if needed."
            ],

            "Fracture": [
                "Do not move the injured part.",
                "Support the injured limb.",
                "Visit the nearest hospital."
            ],

            "Electric Shock": [
                "Turn off the power source.",
                "Do not touch the person directly.",
                "Call 108 immediately."
            ]
        }

        self.history = []
        self.counts = []

    def emergencies(self):
        return list(self.__first_aid.keys())

    def check_emergency(self, emergency):

        if emergency in self.__first_aid:

            self.history.append(emergency)
            steps = self.__first_aid[emergency]
            self.counts.append(len(steps))
            return steps

        return []

    def remove_history(self, emergency):

        if emergency in self.history:

            self.history.remove(emergency)
            return True

        return False

    def report(self):

        details = {}
        details["User"] = self.name
        details["Age"] = self.age
        details["Emergencies Viewed"] = self.history
        details["Total Emergencies"] = len(self.history)
        details["History Type"] = type(self.history).__name__

        if len(self.counts) > 0:
            details["Total Steps"] = sum(self.counts)
            details["Maximum Steps"] = max(self.counts)
            details["Minimum Steps"] = min(self.counts)
        else:
            details["Total Steps"] = 0
            details["Maximum Steps"] = 0
            details["Minimum Steps"] = 0

        return details


if __name__ == "__main__":

    app = FirstAid()

    print("===== FIRST AID ASSISTANT =====")

    name = input("Enter Name : ")
    age = int(input("Enter Age : "))

    app.get_details(name, age)

    while True:

        print("\nAvailable Emergencies")

        for item in app.emergencies():
            print("-", item)

        choice = input("\nChoose Emergency : ").title()

        steps = app.check_emergency(choice)

        if len(steps) == 0:
            print("Invalid Emergency")
        else:
            print("\nFirst Aid Steps")
            for step in steps:
                print("✔", step)

        again = input("\nCheck Another Emergency? (Y/N) : ").upper()

        if again != "Y":
            break

    print("\n===== REPORT =====")

    report = app.report()

    for key in report:
        print(key, ":", report[key])

    print("\nStay Safe!")
