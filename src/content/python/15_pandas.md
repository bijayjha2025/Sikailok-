# File Handling Using Pandas Library
## Concept of File Handling in Python
File handling in Python is the process of creating, reading, writing, and updating files using a Python program. It allows us to store data permanently so that it can be used later.

Common file operations include:
- Reading data from a file.
- Writing data into a file.
- Appending new data to an existing file.

## Modes of File Handling
Python provides different modes to work with files. The three basic modes are:
1. Read Mode (`r`): Used to read data from an existing file.
2. Write Mode (`w`): Used to write data into a file. It creates a new file if it does not exist and overwrites existing content.
3. Append Mode (`a`): Used to add new data at the end of an existing file without deleting its previous content.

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

**Note:** The `close()` function is used to close a file after completing the operation.

## Reading and Writing CSV Files Using Pandas Library
CSV (Comma-Separated Values) is a file format used to store data in tabular form, where values are separated by commas.

Python provides the Pandas library to read and write CSV files easily.

### 1. Reading a CSV File
The `read_csv()` function is used to read data from a CSV file.
Example:
```python
import pandas as pd

data = pd.read_csv("student.csv")
print(data)
```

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

Note:
- `import pandas as pd` imports the Pandas library.
- `DataFrame()` creates a table of data.
- `to_csv()` saves the data into a CSV file.
- `index=False` prevents writing row numbers into the CSV file.