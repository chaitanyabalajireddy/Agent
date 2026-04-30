# Simple Calculator Application

A lightweight command-line calculator written in Python.

## Features

- Basic arithmetic operations:
  - Addition (`+`)
  - Subtraction (`-`)
  - Multiplication (`*`)
  - Division (`/`)
- Input validation for numbers and operations
- Graceful handling of division by zero
- Interactive loop for repeated calculations
- Quit at prompts with `q`

## Requirements

- Python 3.8+

## Run

```bash
python main.py
```

## Example

```text
Simple Calculator
Type 'q' at any prompt to quit.

Enter first number: 10
Choose operation (+, -, *, /): /
Enter second number: 2
Result: 10.0 / 2.0 = 5
```

## CI

This project includes a GitHub Actions workflow at `.github/workflows/python-ci.yml` to run a basic syntax check on push and pull requests.
