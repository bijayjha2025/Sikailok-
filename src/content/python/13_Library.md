# Concept of Libraries and Packages in Python
## Introduction to libraries
In Python, modules and libraries help us organize code, reuse existing files, and avoid writing everything from start.

A module is a Python file(.py) that contains Python code, such as variables, functions, and classes, which we can use in another file.

Meanwhile, a library is a collection of already written code that together provides a specific type of tasks and requirements. A library may contain modules, packages, classes, and functions.

Some examples are:
- `math` module is used for mathematical calculations.
- `random` module is used to generate random numbers.
- `turtle` module is used to draw shapes and pictures.
- `numpy` library is used to work with big arrays and mathematical functions
- `pandas` library is used to organize and analyze data.
- `matplotlib` library is used to create graphs and charts.

Example:
```python
import math
print(math.sqrt(25))

# Here, we have imported the `math` module to find the square root of 25.
```

Output:
```text
5.0
```
## Package in Python
A package is a way of organizing related modules in a folder. It is like a container that contains various functions to perform specific task. It helps in making large Python programs easier to structure, manage, and reuse. For example, `math` package includes `sqrt()` function to perform square root of a number. Another example is `email`, which is a standard Python package that contains different modules for working with email-related tasks.

In simple words:
- A module is a single Python file containing functions, variables, and other code.
- A package is an organized form of related modules in a folder.
- A library is a collection of ready-made code that we can use to perform different tasks.


## Comparison of Library, Module and Package
| Library | Module | Package |
|---|---|---|
| It is a collection of ready-made code used to perform different tasks. | It is a single Python file containing code. | It is a collection of related modules organized together. |
| It helps us use existing code instead of writing everything ourselves. | It helps us organize code into separate files. | It helps us organize related modules into folders. |
| Example: `Pandas` | Example: `math` | Example: `email` |

## Importing modules in Python
Importing means making the code of a module or library available in our program so that we can use it. Python uses the `import` keyword to import modules and libraries. Once imported, we can use their function and features in our program.

There are various ways to import libraries/modules in our program.
### a. Importing the entire/complete Module
Syntax:
```python
import module_name
```

Example:
```python
import math
print(math.sqrt(36))
print(math.pi)
# Here, we have imported the complete `math` library and used its `sqrt()` function and `pi` value.
```

Output:
```text
6.0
3.141592653589793
```

### b. Importing a Specific Function
Syntax:
```python
from module_name import function_name
```

Example:
```python
from math import sqrt
print(sqrt(49))
# Here, we have imported only the `sqrt()` function from the `math` library. So, we do not need to write `math.sqrt()`.
```

Output:
```text
7.0
```

### c. Importing a Module Using an Alias
We can give a short name to a module while importing it. This short name is called an alias. The `as` keyword is used to give an alias.
Syntax:
```python
import module_name as short_name
```

Example:
```python
import math as m
print(m.sqrt(64))
# Here, `m` is used as a short name for the `math` module.
```

Output:
```text
8.0
```

### d. Importing all functions from a module
```python
from math import *
print(sin(90)) #Output depends upon radians
```

Output:
```text
 0.8939966636005579
```

## Standard Libraries in Python
Standard libraries are the modules and packages that come with Python when it is installed. We do not need to install them separately. We can directly import and use them in our programs.
Some commonly used standard libraries and modules are:
- `math`
- `random`
- `turtle`

### a. Math Module
The `math` is a built-in module used to perform different mathematical calculations. It provides ready-made functions such as finding square roots, calculating powers, and finding factorials, and many other.

Example 1: Finding Square Root
```python
import math
number = 25
print("Square Root =", math.sqrt(number))
```
Output:
```text
Square Root = 5.0
```

Example 2: Finding Power
- The `pow()` function is used to calculate the power of a number.
```python
import math
print(math.pow(2, 3))
# Here, 2 is raised to the power of 3.
```
Output:
```text
8.0
```

Example 3: Finding Factorial
- The `factorial()` function is used to find the factorial of a number.
```python
import math
print(math.factorial(5))
```

Output:
```text
120
```

Example 4: Finding the Value of Pi
- The `pi` value is used in mathematical calculations involving circles.
```python
import math
print("Value of Pi =", math.pi)
```

Output:
```text
Value of Pi = 3.141592653589793
```

**Some Common Functions and Values of Math Module**
| Function / Value | Use | Example |
|---|---|---|
| `sqrt()` | Finds the square root. | `math.sqrt(25)` |
| `pow()` | Finds the power of a number. | `math.pow(2, 3)` |
| `factorial()` | Finds the factorial of a number. | `math.factorial(5)` |
| `ceil()` | Rounds a number up to the next integer. | `math.ceil(4.2)` |
| `floor()` | Rounds a number down to the previous integer. | `math.floor(4.8)` |
| `pi` | Gives the value of pi. | `math.pi` |

### b. Random Module
The `random` module is used to generate random numbers and select random items. It is useful in games, quizzes, and other programs where we need random values.

Example 1: Generating a Random Number
- The `randint()` function generates a random integer between two given numbers, including both numbers.
```python
import random
number = random.randint(1, 10)
print("Random Number:", number)
```

Possible Output:
```text
Random Number: 7
```
Note: The output may be different each time we run the program.

Example 2: Generating a Random Decimal Number
- The `random()` function generates a random decimal number greater than or equal to 0 but less than 1.
```python
import random
print(random.random())
```

Possible Output:
```text
0.753421
```

Example 3: Selecting a Random Item
- The `choice()` function selects one random item from a list or another sequence.
```python
import random
fruits = ["Apple", "Mango", "Banana", "Orange"]
print(random.choice(fruits))
```

Possible Output:
```text
Mango
```

Example 4: Tossing a Coin
```python
import random
coin = random.choice(["Head", "Tail"])
print("Result:", coin)
```

Possible Output:
```text
Result: Head
```
Example 5: randrange
```python
import random
number = random.randrange(1, 7)
print(number)
#randrange is same as randint, but the stopping value in randrange is excluded.
```

Possible Output:
```text
1/2/3/4/5/6
```
**Some Common Functions of Random Module**
| Function | Use |
|---|---|
| `random()` | Generates a random decimal number greater than or equal to 0 but less than 1. |
| `randint(a, b)` | Generates a random integer between `a` and `b`, including both. |
| `choice()` | Selects a random item from a sequence. |
| `shuffle()` | Randomly changes the order of items in a list. |

**Note:** The `shuffle()` function changes the original list instead of returning a new shuffled list.

### c. Turtle Module
The `turtle` module is used to draw different shapes, pictures, figures, or designs on the screen. It helps us to represent the graphics of the terminal. It provides a small arrow-like cursor called a turtle, which moves according to the commands given in the program. It is mainly used by beginners to learn programming through drawing.

Example 1: Drawing a Square
```python
import turtle

t = turtle.Turtle()

t.forward(100)
t.right(90)
t.forward(100)
t.right(90)
t.forward(100)
t.right(90)
t.forward(100)
t.right(90)

turtle.done()
```

**Explanation:**
- `import turtle` imports the turtle module.
- `turtle.Turtle()` creates a turtle object.
- `forward(100)` moves the turtle forward by 100 steps.
- `right(90)` turns the turtle 90 degrees to the right.
- `turtle.done()` keeps the drawing window open.

**Example 2: Drawing a Triangle**
```python
import turtle

t = turtle.Turtle()

for i in range(3):
    t.forward(100)
    t.right(120)

turtle.done()
```
This program draws an equilateral triangle.

**Some Common Turtle Commands**
| Command | Use |
|---|---|
|forward()| Moves the turtle forward by a specified amount|
|backward():| Moves the turtle backward by a specified amount|
|right():| Turns the turtle clockwise by a specified angle|
|left():| Turns the turtle counterclockwise by a specified angle|
|goto():| Moves the turtle to a specified position|
|pendown():| Puts down the turtle’s tail so that it draws when it moves|
|penup():| Stops the turtle from drawing|
|Turtle():| Creates and returns a new turtle object|
|mainloop():| Tells the window to wait for the user to do something|
|color()|Changes the color of the turtle’s pen|
|fillcolor()|Changes the color of the turtle will use to fill a polygon|

Some Example of using Turtle Commands
| Command | Use |
|---|---|
| `forward(100)` | Moves the turtle forward by 100 steps. |
| `backward(100)` | Moves the turtle backward by 100 steps. |
| `right(90)` | Turns the turtle to the right by 90 degrees. |
| `left(90)` | Turns the turtle to the left by 90 degrees. |
| `penup()` | Lifts the pen so that no line is drawn while moving. |
| `pendown()` | Puts the pen down so that a line is drawn while moving. |
| `circle(50)` | Draws a circle with a radius of 50 steps. |
| `color("red")` | Changes the drawing color to red. |

> **Note:** Turtle programs need a graphical environment to display the drawing window. They may not work in some online Python compilers.

## Introduction to Popular Python Libraries
Apart from standard libraries, Python also provides many popular libraries that are used for different purposes. Some of them need to be installed separately before use.

### a. Pandas Library
Pandas is a popular Python library used to work with data. It helps us store, organize, manage, and analyze data easily. It is commonly used when working with information arranged in rows and columns, just like a table in a spreadsheet. It is even more important way of working with large datasets. It is also a comprehensive tool for reading and writing data between different formats. It supports reading and writing data to / from various file formats (CSV, Excel, SQL, etc.).

To run panda, we need to install it using following command.
```python
pip install pandas
```

Alternatively, you can use:
```bash
python -m pip install pandas
```

Once installed, verify the installation using:
```bash
import pandas as pd

print(pd.__version__)
```

**Uses of Pandas:**
- To organize data in rows and columns.
- To read data from files.
- To search and filter data.
- To calculate the total, average, and other values from data.

**Some commonly used functions in pandas are:**
| Command | Use |
|---|---|
|pandas.read_csv()|Loads data from a CSV file into a table-like structure called a DataFrame.|
|DataFrame.info()|Shows a summary of the DataFrame: column names, data types, and missing values.
|DataFrame.shape|Returns the size of the DataFrame as a tuple (rows, columns).|
|pandas.DataFrame()|Creates a table (DataFrame) with rows and columns that can hold different types of data|

Example:
```python
import pandas as pd

data = {
    "Name": ["Ram", "Sita", "Hari"],
    "Marks": [80, 90, 75]
}

df = pd.DataFrame(data)

print(df)
```

Output:
```text
   Name  Marks
0   Ram     80
1  Sita     90
2  Hari     75
```

Here:
- `import pandas as pd` imports the Pandas library and gives it the short name `pd`.
- `data` stores the students' names and marks.
- `pd.DataFrame(data)` converts the data into a table.
- `print(df)` displays the table.

### Matplotlib Library
Matplotlib is a Python library used in data visualizations.  It was created by John D. Hunter. It is open source and we can use it freely. It allows us to create graphs and charts from data, making it easier to understand data through pictures and graphical representations. It can create different types of visualization reports like line plots, scatter plots, histograms, bar charts, pie charts, box plots, and many more different plots. This library also supports 3-dimensional plotting

**Uses of Matplotlib:**
- To draw line graphs.
- To create bar charts.
- To create pie charts.
- To compare different values.
- To represent data visually.

Example: Drawing a Line Graph
```python
import matplotlib.pyplot as plt
days = ["Sunday", "Monday", "Tuesday", "Wednesday"]
temperature = [25, 28, 26, 30]
plt.plot(days, temperature)
plt.title("Daily Temperature")
plt.xlabel("Days")
plt.ylabel("Temperature")
plt.show()
```

**Explanation:**
- `import matplotlib.pyplot as plt` imports the plotting module of Matplotlib.
- `days` stores the names of the days.
- `temperature` stores the temperature values.
- `plt.plot()` creates a line graph.
- `plt.title()` gives a title to the graph.
- `plt.xlabel()` gives a name to the horizontal axis.
- `plt.ylabel()` gives a name to the vertical axis.
- `plt.show()` displays the graph.

> **Note:** Matplotlib is useful for displaying information in the form of graphs instead of only using numbers and tables.

## Difference Between Standard and External Libraries
| Standard Libraries | External Libraries |
|---|---|
| Come with the Python installation. | Usually need to be installed separately. |
| No separate installation is required. | Installation may be required before use. |
| Examples: `math`, `random`, `turtle`. | Examples: `pandas`, `matplotlib`. |

```bash
python -m pip install matplotlib
```

Alternately,
```bash
pip install matplotlib
```

## Installing External Libraries
Some Python libraries do not come with the standard Python installation. We need to install them before using them.

Python commonly uses the `pip` command to install external libraries.

Syntax:
```bash
pip install library_name
```

Example:
To install Pandas:
```bash
pip install pandas
```

To install Matplotlib:
```bash
pip install matplotlib
```

Alternatively, we can use:
```bash
python -m pip install pandas
```

After installation, we can import and use these libraries in our Python programs.