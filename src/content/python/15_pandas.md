# File Handling in Python and Using Pandas
## Concept of File Handling in Python
File handling is the process of creating, reading, writing, and updating files using a Python program. It allows us to store data permanently so that it can be used later.

Common file operations include:
- Reading data from a file.
- Writing data into a file.
- Appending new data to an existing file.

## Benefits of file handling in Python 
- It allows us to create, read, write, rename, and delete files easily.
- It supports different types of files, such as text files, CSV files, and binary files.
- Python provides simple functions that make working with files easy.
- Python file handling works on different operating systems like Windows, Linux, and Mac.

## Difficulties of file handling in Python
- Errors may occur if a file is missing, locked, or cannot be accessed.
- Improper file handling may allow unauthorized access to important files.
- Working with large or complex files may require extra care and knowledge.
- Handling very large files can sometimes take more time and computer resources.

## Modes of File Handling
Python provides different modes to work with files. The three basic modes are:
1. Read Mode (`r`): This mode is used to read data from an existing file, but we can't make changes to it.
2. Write Mode (`w`): This mode allows us to write data into a file, but we can't read from it. It creates a new file if it does not exist and overwrites existing content.
3. Append Mode (`a`): This mode adds new data at the end of an existing file without deleting its previous content. We can write to the file, but we can’t read from this mode.

### Example:
```python
# Write mode
file = open("student.txt", "w")
file.write("Hello Students")
file.close()

# Read mode
file = open("student.txt", "r")
print(file.read())
file.close()

# Append mode
file = open("student.txt", "a")
file.write("\nWelcome to Python")
file.close()
```
Note:
- The open() function is used to open a file.
- The write() function is used to write data into a file.
- The read() function is used to read data from a file.
- The close() function is used to close a file after completing the operation.

Using the with Statement
The with statement can also be used to open files. It automatically closes the file after the operation is completed.

Example:
```python
with open("student.txt", "r") as file:
    print(file.read())
```

Introduction to CSV Files
CSV stands for Comma-Separated Values. It is a file format used to store data in tabular form, where values are generally separated by commas. A CSV file can store data in rows and columns, similar to a table in a spreadsheet.

Example of a CSV file(student.csv):
```text
Name,Age
Ram,15
Sita,16
Hari,15
```

## Reading and Writing CSV Files Using Pandas Library
Python provides the Pandas library to read and write CSV files easily.

Advantages of using CSV Files:
- CSV files are plain text, making them easy to open and edit in virtually any text editor or spreadsheet program (e.g., Excel, Google Sheets).
- The structure of a CSV file is simple, so it’s easy to generate and parse them programmatically.
- Almost every programming language, including Python, has built-in support for reading and writing CSV files.
- Python’s csv module reads and writes data row by row, which means it can handle large files without consuming too much memory.
- No additional installation is needed, and it is straightforward to implement.

Installing Pandas:
Before using Pandas, we need to install it using the following command:
```bash
pip install pandas
```
Note: Pandas only needs to be installed once in the relevant Python environment.

### 1. Reading a CSV File
The `read_csv()` function is used to read data from a CSV file.
Example:
```python
import pandas as pd

data = pd.read_csv("student.csv")
print(data)
```
Output:
```text
   Name  Age
0  Ram   15
1  Sita  16
2  Hari  15
```
Here, Name  Age
0   Ram   15
1  Sita   16
2  Hari   15

Here:
- import pandas as pd imports the Pandas library.
- read_csv() reads data from the specified CSV file.
- print(data) displays the contents of the file.

### 2. Writing a CSV File
The `to_csv()` function is used to write data into a CSV file.

Example:
```python
import pandas as pd

data = {
    "Name": ["Ram", "Sita", "Hari"],
    "Age": [15, 16, 15]
}

df = pd.DataFrame(data)
df.to_csv("student.csv", index=False)
```
Content of the generated file(student.csv):
```text
Name,Age
Ram,15
Sita,16
Hari,15
```

Note:
- `import pandas as pd` imports the Pandas library.
- `DataFrame()` creates a table of data.
- `to_csv()` saves the data into a CSV file.
- `index=False` prevents writing row numbers into the CSV file.

> Note: If index=False is not used, Pandas also writes the row index (0, 1, 2, etc.) into the CSV file.

Important Functions and Their Uses
|Function|Purpose|
|--------|-------|
|open()|Opens a file.|
|read()|Reads data from a file.|
|write()|Writes data into a file.|
|close()|Closes an opened file.|
|pd.read_csv()|Reads data from a CSV file using Pandas.|
|pd.DataFrame()|Creates a tabular data structure.|
|to_csv()|Saves data into a CSV file using Pandas.|