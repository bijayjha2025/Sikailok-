# User-Defined Functions
## Functions in Python
A function is a block of code or a set of statements that performs a particular task. It can be used whenever needed. There are two main types of functions in Python.

### 1. Built-in Functions
These are the functions that are already provided by Python and can be used directly.
#### Examples: `print()`, `input()`, `len()`, `type()`

### 2. User-defined Functions
The functions that are created by the user to perform a specific task are called user-defined functions. They are defined using the `def` keyword.

## Advantages of Using Functions
- Code Reusability: Once created, functions can be used many times.
- Code Readability: Functions make code easier to understand by breaking it into smaller blocks or tasks.
- Code Reduction: Functions reduce the amount of repeated code required in a program.
- Easy Debugging: Errors can be found and fixed easily within specific functions.
- Easy Maintenance: Code can be modified easily and is easier to manage, change, or update.

## Creating User-defined Functions
In Python, creating a user-defined function involves two parts:
### a. Function Definition
We use the `def` keyword to define a user-defined function.

#### Syntax:
```python
def function_name():  # Function header must end with :
    statements
```

### b. Function Call
To call a function, write the name of the defined function, followed by parentheses `()`. Note that a function must be called to execute the statements inside it.

#### Syntax:
```python
function_name()
```

#### Example of a Basic Function
```python
def welcome():
    print("Welcome to Python Programming!")

welcome()
welcome()
# Notice that we can call the same function as many times as we want.
```

Output:
```text
Welcome to Python Programming!
Welcome to Python Programming!
```

In this program:
- `def` is a keyword used to define a function.
- `welcome` is the name of the function.
- `()` represents the parentheses used in the function definition.
- The indented statement is the body of the function.
- `welcome()` is a function call used to execute the function.

### Example: Function to Add Two Numbers
```python
def add():
    a = 10
    b = 20
    print("Sum =", a + b)

add()
```

Output:
```text
Sum = 30
```

## Scope of Variables
Scope refers to the specific part of a program where a variable can be accessed. In Python, variables are commonly discussed in two categories based on their scope:

### a. Local Variable
A variable created inside a function is called a local variable. It can normally be used only within that function.

Example:
```python
def student():
    name = "Ram"
    print("Student Name:", name)

student()
```

Output:
```text
Student Name: Ram
```
Here, `name` is a local variable because it is created inside the `student()` function. We cannot normally use it outside that function.

### Example to Demonstrate the Scope of a Variable:
```python
def num():
    x = 10
    print(x)

num()
print(x)  # Error: x is not defined outside the function.
```

Output:
```text
10
NameError: name 'x' is not defined
```

### b. Global Variable
A variable created outside all functions is called a global variable. It can be accessed from different parts of the program, including inside functions.

Example:
```python
school = "ABC School"

def display():
    print("School Name:", school)

display()
print(school)
```

Output:
```text
School Name: ABC School
ABC School
```
Here, `school` is a global variable because it is created outside the function. Both the function and the main program can access it.

**Difference Between Local and Global Variables**

| Local Variable | Global Variable |
|---|---|
| It is created inside a function. | It is created outside all functions. |
| It can normally be used only inside the function where it is created. | It can be accessed from different parts of the program. |
| It cannot normally be accessed outside its function. | It can be accessed inside and outside functions. |

> **Note:** If we want to change the value of a global variable from inside a function, Python uses the `global` keyword. This keyword is not required just to read the value of a global variable.

Example:
```python
x = 10

def change():
    global x
    x = 20

change()
print(x)
```

Output:
```text
20
```

## Returning a Value
The `return` statement is used to send a result from a function back to the place where the function was called.

Example:
```python
def add():
    a = 10
    b = 20
    return a + b  # Returns the result to the place where the function is called.

result = add()  # The returned value is stored in the variable result.
print(result)
```

Output:
```text
30
```

**Test Your Understanding: Predict the Output**
```python
def add():
    a = 10
    b = 20
    return a + b

add()
```

Output:
```text
                         #Nothing is printed, so it will be empty
```

### Examples of Returning Different Values
#### a. Returning an Integer
```python
def square(number):
    return number * number

print(square(5))
```

Output:
```text
25
```

#### b. Returning a String
```python
def get_name():
    return "Sita"

print(get_name())
```

Output:
```text
Sita
```

#### c. Returning a Boolean Value
```python
def is_pass(marks):
    return marks >= 40

print(is_pass(65))
```

Output:
```text
True
```

#### d. Returning Multiple Values
A function can return more than one value by separating the values with commas. Python packs these values into a tuple.

Example 1:
```python
def num(a, b):
    return a, b

x, y = num(5, 6)
print(x, y)
```
Output:
```text
5 6
```

Example 2:
```python
def num(a, b):
    return a * a, a * b

squareA, productB = num(5, 6)
print(squareA, productB)
```

Output:
```text
25 30
```

### Difference Between `print()` and `return`
| `print()` | `return` |
|---|---|
| It is a built-in function used to display a value on the screen. | It is a keyword used to send a value back from a function. |
| It is used to show information to the user. | It returns the value when called and it is used when the result is needed for further use. |
| It does not return the displayed value as the function's result. | The returned value can be stored in a variable or used in another calculation. |

Example:
```python
def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

add_print(5, 3)

answer = add_return(5, 3)
print(answer * 2)

# The first function only displays the sum.
# The second function returns the sum, so we can use it in another calculation.
```

Output:
```text
8
16
```

## Parameters and Arguments

### a. Parameters
Parameters are placeholders (variables) written inside the parentheses while defining a function. They receive values passed to the function during a function call.

Example:
```python
def add(a, b):
    print("Sum =", a + b)
# Here, a and b are parameters because they are written in the function definition.
```

### b. Arguments
Arguments are the actual values passed to a function when it is called.

Example:
```python
def add(a, b):
    print("Sum =", a + b)

add(10, 20)
# In this example, a and b are parameters, while 10 and 20 are arguments.
```

Output:
```text
Sum = 30
```

**Difference Between Parameters and Arguments**
| Parameters | Arguments |
|---|---|
| Parameters are the variable names written in the function definition. | Arguments are the actual values that have been passed during the function call. |
| They receive values from arguments. | They provide values to parameters. |
| Example: `a, b` in `def add(a, b):` | Example: `10, 20` in `add(10, 20)` |

## Passing Arguments to a Function
Passing arguments means giving values to a function when calling it. The function receives these values through its parameters.

Example:
```python
def show_student(name, age):
    print("Name:", name)
    print("Age:", age)

show_student("Sita", 15)
# In this example, "Sita" and 15 are passed as arguments.
# The parameters name and age receive these values.
```

Output:
```text
Name: Sita
Age: 15
```

> Note that string values must be enclosed within quotation marks when passing them as arguments.

### Common Ways of Passing Arguments
#### i. Positional Arguments
When values are passed in the same order as the parameters, they are called positional arguments.

Example:
```python
def student(name, age):
    print("Name:", name)
    print("Age:", age)

student("Hari", 16)
# Here, "Hari" is passed to name, and 16 is passed to age
# because the values are given in the same order as the parameters.
```

Output:
```text
Name: Hari
Age: 16
```

#### ii. Keyword Arguments
When we pass values by writing the parameter names, they are called keyword arguments. They are also called named arguments. We can pass keyword arguments in any order, provided we use the correct parameter names.

Example:
```python
def student(name, age):
    print("Name:", name)
    print("Age:", age)

student(age=16, name="Hari")
# Here, the values are passed using parameter names.
# Therefore, their order does not matter.
```

Output:
```text
Name: Hari
Age: 16
```

#### iii. Default Arguments
A parameter that is given a default value in the function definition is called a default parameter. If no value is passed for that parameter during the function call, the default value is used.

Example:
```python
def greet(name="Student"):
    print("Hello", name)

greet("Ram")
greet()

# In the first function call, "Ram" is passed, so it is used.
# In the second call, no value is passed, so the default value "Student" is used.
```

Output:
```text
Hello Ram
Hello Student
```

## Void and Non-Void Functions in Python

### a. Void Function
A void function is a function that does not return any meaningful value. It performs a task and finishes its execution.

Example:
```python
def add(a, b):
    print(a + b)

add(5, 3)
```

Output:
```text
8
```

### b. Non-Void Function
A non-void function is a function that returns a value using the `return` statement.

Example:
```python
def add(a, b):
    return a + b

result = add(5, 3)
print(result)
```

Output:
```text
8
```

> **Note:** Python does not have a separate `void` keyword. A function without a `return` statement automatically returns `None`. Therefore, void and non-void are commonly used terms to explain whether a function returns a useful value.