# Error Handling: Errors and Exceptions in Python
## Introduction to Errors in Python
As a programmer, we know that errors are an inevitable part of the coding process. No matter how well you plan and code, things can (and often do) go wrong. That’s where error handling comes into play. 

### Errors
An error is an issue/mistake in a program that may prevent it from running currently or producing the expected result. Errors are common while writing programs. Some common examples of errors are:
- Writing a wrong statement.
- Dividing a number by zero.
- Using an undefined variable.
- Writing an incorrect calculation.

Errors can be broadly discussed in three categories:
### Syntax Errors
A syntax error occurs when we write code that does not follow the rules of Python or simply when the written code violates the Python rules.

Example:
```python
print("Hello World"
```
Output:
```text
SyntaxError: '(' was never closed
Here, the closing parenthesis `)` is missing.
```

### Runtime Errors
A runtime error occurs while a program is running. These errors usually occur when Python encounters an operation that cannot be performed.

Example:
```python
a = 10
b = 0

print(a / b)
```

Output:
```text
ZeroDivisionError: division by zero
Here, the program tries to divide 10 by 0, which is not allowed.
```

### Logical Errors
A logical error occurs when a program runs without showing an error, but produces an incorrect result because of a mistake in the logic.

**Example:**

```python
a = 10
b = 20

print("Sum =", a - b)
```

Output:
```text
Sum = -10
Here, the program should calculate the sum, but we have used the subtraction operator `-` instead of the addition operator `+`.
```

### Exceptions
An exception is an error or unexpected event that occurs during the execution of a program and interrupts its normal flow. They are not unconditionally fatal. Python provides a way to handle exceptions so that the program can continue running instead of stopping unexpectedly.

**Examples of Common Exceptions:**
| Exception | Meaning |
|---|---|
| `ZeroDivisionError` | Occurs when a number is divided by zero. |
| `NameError` | Occurs when we use a variable that is not defined. |
| `ValueError` | Occurs when a value is of the correct type but is not suitable for an operation. |
| `TypeError` | Occurs when an operation is performed on an inappropriate data type. |
| `IndexError` | Occurs when we try to access an invalid index of a list. |

Example:
```python
a = 10
b = 0
print(a / b)
```
Here, Python raises a `ZeroDivisionError` because division by zero is not allowed.

## Exception Handling
Exception handling is the process of handling errors that occur during the execution of a program so that the program does not stop unexpectedly.
Python uses the `try` and `except` blocks to handle exceptions.

Exception handling helps us:
- Prevent programs from stopping unexpectedly.
- Display meaningful error messages.
- Handle errors in a controlled way.
- Make programs more reliable.

## try-except Block in Python
The `try-except` block is used to handle exceptions in Python.
The `try` block contains code that may cause an exception.
The `except` block contains code that executes when a matching exception occurs in the `try` block.

### Syntax:
```python
try:
    statements
except:
    statements
```

### Working of try-except Block
1. Python first executes the statements inside the `try` block.
2. If no exception occurs, the `except` block is skipped.
3. If an exception occurs, Python stops executing the remaining statements in the `try` block.
4. Python executes the matching `except` block.
5. After handling the exception, the program continues with the statements after the `try-except` block.

### Example: Handling Division by Zero
```python
try:
    a = 10
    b = 0
    print(a / b)

except:
    print("Cannot divide by zero")
```

Output:
```text
Cannot divide by zero
```
Here:
- The `try` block contains the division operation.
- Since `b` is 0, a `ZeroDivisionError` occurs.
- The `except` block handles the error and displays a message.

## Handling Specific Exceptions
We can handle a specific type of exception by writing its name after the `except` keyword. This helps us display a suitable message for a particular error.

### Syntax:
```python
try:
    statements
except ExceptionName:
    statements
```

### Example 1: Handling ZeroDivisionError
```python
try:
    a = 10
    b = 0
    print(a / b)

except ZeroDivisionError:
    print("Division by zero is not allowed")
```

Output:
```text
Division by zero is not allowed
```

### Example 2: Handling ValueError
A `ValueError` occurs when a value is not suitable for an operation. For example, converting a non-numeric string into an integer causes a `ValueError`.

```python
try:
    number = int(input("Enter a number: "))
    print("Number =", number)

except ValueError:
    print("Please enter a valid integer")
```

Example Output:
```text
Enter a number: hello
Please enter a valid integer
```

Here, the user enters `hello`, which cannot be converted into an integer. Therefore, Python raises a `ValueError`, and the `except` block handles it.

## Handling Multiple Exceptions
A program may contain different types of errors. We can use multiple `except` blocks to handle different exceptions separately.

### Syntax:
```python
try:
    statements

except ExceptionName1:
    statements

except ExceptionName2:
    statements
```

### Example:
```python
try:
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))

    print("Result =", a / b)

except ValueError:
    print("Please enter numbers only")

except ZeroDivisionError:
    print("Cannot divide by zero")
```

Example Output 1:
```text
Enter first number: 10
Enter second number: 0
Cannot divide by zero
```
Example Output 2:
```text
Enter first number: hello
Please enter numbers only
```

Here:
- `ValueError` handles invalid number input.
- `ZeroDivisionError` handles division by zero.

## try-except-else Block
The `else` block is used with `try-except`.
The `else` block executes only when no exception occurs in the `try` block.

### Syntax:
```python
try:
    statements

except ExceptionName:
    statements

else:
    statements
```

### Example:
```python
try:
    a = 10
    b = 2
    result = a / b

except ZeroDivisionError:
    print("Cannot divide by zero")

else:
    print("Result =", result)
```

**Output:**

```text
Result = 5.0
```

Here, no exception occurs in the `try` block, so the `else` block executes.

## 8. try-except-finally Block
The `finally` block is used to execute code whether an exception occurs or not. It is commonly used for cleanup tasks, such as closing files.

### Syntax:
```python
try:
    statements

except ExceptionName:
    statements

finally:
    statements
```

### Example:
```python
try:
    a = 10
    b = 0
    print(a / b)

except ZeroDivisionError:
    print("Cannot divide by zero")

finally:
    print("Program completed")
```

Output:
```text
Cannot divide by zero
Program completed
```

Here:
- The `except` block handles the exception.
- The `finally` block executes whether an exception occurs or not.

## Difference Between Errors and Exceptions
| Errors | Exceptions |
|---|---|
| Errors are mistakes in a program. | Exceptions are errors that occur during program execution and can often be handled. |
| Some errors occur before the program starts running, such as syntax errors. | Exceptions commonly occur while the program is running. |
| Examples: Syntax errors and logical errors. | Examples: `ZeroDivisionError`, `ValueError`, `NameError`. |

**Note:** In Python, exceptions are also part of the broader error system. The term "error" is commonly used in general, while "exception" refers to an event that Python can raise and handle.