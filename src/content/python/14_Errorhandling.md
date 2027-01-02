# Error Handling
As a programmer, we know that errors are an inevitable part of the coding process. No matter how well we plan and code, things can go wrong. That’s where error handling comes into play. 

## Errors
An error is a mistake or problem in a program that may prevent it from executing correctly or producing the expected result. Errors are common while writing programs. Some common examples of errors are:
- Writing a wrong statement.
- Dividing a number by zero.
- Using an undefined variable.
- Writing an incorrect calculation.

Errors can be broadly discussed in the following categories:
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

### Name Error
A name error occurs when a variable or function name is not defined or is misspelled.

Example:
```python
print(dontKnowVariable)
```

Output:
```text
NameError: name 'dontKnowVariable' is not defined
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
```
Here, the program tries to divide 10 by 0, which is not allowed.

### Logical Errors
A logical error occurs when a program runs without showing an error, but produces an incorrect result because of a mistake in the logic.

Example:

```python
a = 10
b = 20

print("Sum =", a - b)
```

Output:
```text
Sum = -10
```
Here, the program should calculate the sum, but we have used the subtraction operator `-` instead of the addition operator `+`.

### Index Error
An index error occurs when we try to access an index that is out of range for a list or string.

Example:
```python
myList = [1, 2, 3]
print(myList[5])  # Trying to access index 5 which does not exist
```

Output:
```text
IndexError: list index out of range
```

### Module Not Found Error
This error occurs when trying to import a module that does not exist or is not installed.

Example:
```python
import nonExistentModule  # Trying to import a module that does not exist
```

Output:
```text
ModuleNotFoundError: No module named 'nonExistentModule
```

### Import Error
This kind of error occurs when there is an error in importing a module or package.

Example:
```python
from math import power
print(power(2, 3))
```

Output:
```text
ImportError: cannot import name 'power' from 'math'
```


## Exceptions
An exception is an error or unexpected event that occurs during the execution of a program and interrupts its normal flow. Python provides a way to handle exceptions so that the program can continue running instead of stopping unexpectedly.

*Examples of Common Exceptions:*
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

Exception handling helps us prevent programs from stopping unexpectedly, display meaningful error messages, handle errors in a controlled way and make programs more reliable.

Python provides four important blocks for exception handling:
1. try
2. except
3. else
4. finally

## Blocks in exception handling
- The `try` block contains the code that might generate an error during program execution.
- The `except` block is used to handle errors generated inside the try block. If an error occurs, Python executes the matching except block instead of stopping the program abruptly.
- The `else` block executes only when no error occurs inside the try block. In simple words, if the try block executes successfully, the else block runs.
-  The `finally` block normally executes, whether an exception occurs or not. It is used to execute important statements that should run at the end of the operation.

### Syntax:
```python
try:
    statements that might generate an error
except ErrorType:
    statements to handle the error
else:
    statements to execute if no error occurs
finally:
    statements that always execute
```

> Note: The else and finally blocks are optional. We can use try with except, or try with finally, or combine the blocks as required.

#### Example of using all four blocks together.
```python
try:
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))

    result = a / b

except ValueError:
    print("Please enter valid numbers")

except ZeroDivisionError:
    print("Cannot divide by zero")

else:
    print("Result =", result)

finally:
    print("Program execution completed")
```
### Working of the blocks
1. Python first executes the statements inside the try block.
2. If no exception occurs, the except block is skipped and the else block executes (if provided).
3. If an exception occurs, Python stops executing the remaining statements in the try block.
4. Python searches for a matching except block and executes it.
5. The else block is skipped if an exception occurs.
6. The finally block normally executes at the end, whether an exception occurs or not.
7. After exception handling, the program continues with the statements following the exception-handling structure, provided the exception was handled.

### Things to consider
- try is compulsory.
- At least one except or finally block must follow try.
- except is used to handle errors.
- else and finally are optional.
- Multiple except blocks can be used to handle different errors.

### Example:
A simple example to handle division by zero
```python
try:
    a = 10
    b = 0
    print(a / b)

except ZeroDivisionError:
    print("Cannot divide by zero")
```
Here:
- The `try` block contains the division operation.
- Since `b` is 0, a `ZeroDivisionError` occurs.
- The `except` block handles the error and displays a message.

Output:
```text
Cannot divide by zero
```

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
Here, the user enters `hello`, which cannot be converted into an integer. Therefore, Python raises a `ValueError`, and the `except` block handles it.

Example Output:
```text
Enter a number: hello
Please enter a valid integer
```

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
Here:
`ValueError` handles invalid number input.
`ZeroDivisionError` handles division by zero.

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

## Difference Between Errors and Exceptions
| Errors | Exceptions |
|---|---|
| Errors are general problems or mistakes in a program. | Exceptions are events raised by Python that interrupt normal program execution. |
| They may occur due to incorrect syntax, logic or operations. | They can often be handled using exception handling. |
| Examples: Syntax errors and logical errors. | Examples: `ZeroDivisionError`, `ValueError`, `NameError`, `TypeError`. |

**Note:** In Python, exceptions are also part of the broader error system. The term "error" is commonly used in general, while "exception" refers to an event that Python can raise and handle.