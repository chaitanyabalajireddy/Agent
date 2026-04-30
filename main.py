def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


def divide(a, b):
    if b == 0:
        raise ZeroDivisionError("Cannot divide by zero.")
    return a / b


def get_number(prompt):
    while True:
        value = input(prompt).strip()
        try:
            return float(value)
        except ValueError:
            print("Invalid number. Please try again.")


def get_operation():
    operations = {
        "+": add,
        "-": subtract,
        "*": multiply,
        "/": divide,
    }
    while True:
        op = input("Choose operation (+, -, *, /): ").strip()
        if op in operations:
            return op, operations[op]
        print("Invalid operation. Please choose one of +, -, *, /.")


def main():
    print("Simple Calculator")
    print("Type 'q' at any prompt to quit.\n")

    while True:
        first_raw = input("Enter first number: ").strip()
        if first_raw.lower() == "q":
            print("Goodbye!")
            break

        try:
            first = float(first_raw)
        except ValueError:
            print("Invalid number. Please try again.\n")
            continue

        op_symbol, operation = get_operation()

        second_raw = input("Enter second number: ").strip()
        if second_raw.lower() == "q":
            print("Goodbye!")
            break

        try:
            second = float(second_raw)
        except ValueError:
            print("Invalid number. Please try again.\n")
            continue

        try:
            result = operation(first, second)
            if result.is_integer():
                result = int(result)
            print(f"Result: {first} {op_symbol} {second} = {result}\n")
        except ZeroDivisionError as exc:
            print(f"Error: {exc}\n")


if __name__ == "__main__":
    main()
