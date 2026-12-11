# DML (Data Manipulation Language)
DML stands for Data Manipulation Language. It is a group of SQL commands used to work with the data stored in database tables.

It helps users insert new records, retrieve existing data, update values, and delete unwanted records from database. These commands handle data directly. 

> **NOTE**: Unlike DDL commands which cannot be rolled back, DML commands can be rolled back if needed unless a COMMIT command is used.

DML Commands
|Commands|Description|
|--------|-----------|
|INSERT|Adds new records into a table|
|SELECT|Retrieves data from one or more tables|
|UPDATE|Modifies existing data in a table|
|DELETE|Removes records from a table|

## A. INSERT query
The INSERT query is used to add new records(rows) into a database table.

#### Syntax:
```sql
INSERT INTO table_name (column1, column2, column3)
VALUES (value1, value2, value3);
```

### Example:
Suppose we have a table named `Students` with three columns: Student_ID, Name and Age.
```sql
INSERT INTO Students (Student_ID, Name, Age)
VALUES (101, 'Albert', 15);
```
*This command adds a new student record to the Students table.*

We can also insert multiple records using a single INSERT statement.
```sql
INSERT INTO Students (Student_ID, Name, Age)
VALUES
(102, 'Isaac', 14),
(103, 'Einstein', 15);
```
*This command adds two student records at once.*

#### Data Types that need quotation in ' ' in MySQL
1. Character Strings: CHAR, VARCHAR
2. Date and Time: DATE, TIME, DATETIME, TIMESTAMP.

Example:
```sql
INSERT INTO users (username, registration_date, status)
VALUES ('Delta', '2026-07-01', 'Active');
```
Another example of INSERT query:
```sql
INSERT INTO students(ID, SName)
VALUES(2, 'Tom'), (3, 'Jack')
```

## B. SELECT query
The SELECT query retrieves or displays data from a database table and lets us view them.
Syntax:
```sql
SELECT column(s)_name
FROM table_name;
```

### a. Displaying All Records
#### Syntax:
```sql
SELECT * FROM table_name;
```

#### Example:
```sql
SELECT * FROM Students;
```
*This command displays all columns and records from the `Students` table. The `*` symbol means all columns.*

### b. Displaying from a specific column
#### Syntax:
```sql
SELECT col_name FROM table_name;
```

#### Example:
```sql
SELECT Name FROM Students;
```
*This command displays only the `Name` column.*

### c. Displaying records from multiple columns
#### Syntax:
```sql
SELECT col_name, col_name2, col_name3 FROM table_name;
```

#### Example:
```sql
SELECT Name, Age FROM Students;
```
*This command displays only the `Name` and `Age` columns.*

## C. UPDATE query
The UPDATE query is used to modify records(rows) in a database table.

#### Syntax:
```sql
UPDATE table_name
SET column_name = new_value
WHERE condition;
```

#### a. To update data of a single column
```sql
UPDATE students
SET Class = 9
WHERE ID = 2;
```
*This query updates the Class of the student whose ID is 2 in the students table to 9.*

#### b. To update data of multiple columns
```sql
UPDATE students
SET Class = , Grade = 'C'
WHERE ID = 4;
```
*This query updates the Class and Grade of the student whose ID is 4 in the students table to 7 and 'C' respectively.*

#### c. To update multiple records automatically based on some condition
```sql
UPDATE students
SET ID = ID + 1
WHERE ID >= 1
```
*Consider a scenario where a new student is admitted to a class. He has to be assigned the ID 1. This query automatically increases the ID of the students whose ID is 1 or more in the students table by 1.*

> **Important:** Always use the WHERE clause when you want to update specific records. If we do not use WHERE, all records in the table may be updated.

## D. DELETE query
The DELETE query is used to remove one or more records from a database table.

### Syntax:
```sql
DELETE FROM table_name
WHERE condition;
```

### Example:
```sql
DELETE FROM Students
WHERE Student_ID = 103;
```
*This command removes the record of the student whose Student_ID is 103.*

> **Important:** Always use the WHERE clause when you want to delete specific records. If we do not use WHERE, all records in the table will be deleted. However, the table structure will remain.

### a. To delete a single record (row)
```sql
DELETE FROM students
WHERE ID = 2;
```
*This query deletes the record/row is 2.*

### b. To delete multiple records (rows) based on a condition
```sql
DELETE FROM students
WHERE ID > 3;
```
*This query deletes all records/rows from the students table where the ID is greater than 3.*

### c. To delete all records (rows) of a table
```sql
DELETE FROM students;
```
*This query deletes all records/rows from the students table. The table structure (columns, data types, constraints) will remain, but will contain no data.*

### DELETE FROM vs. TRUNCATE
Both `DELETE FROM students;` and `TRUNCATE TABLE students;` remove all rows while keeping the table itself.

However, they are not the same. `DELETE` is a `DML` command that deletes rows individually, while `TRUNCATE` is a `DDL` command that quickly empties the entire table, resets AUTO_INCREMENT, and generally cannot be rolled back in MySQL.

Suppose the students table contains five records with IDs 1, 2, 3, 4, and 5. If you execute DELETE FROM students;, all the records are removed, but the AUTO_INCREMENT counter is not reset. Therefore, when you insert a new record such as David, the new record will receive ID 6 instead of ID 1.

In contrast, if you execute TRUNCATE TABLE students;, all the records are removed and the AUTO_INCREMENT counter is reset. As a result, when you insert David after truncating the table, the new record will receive ID 1.

### Clauses in MySQL
They are built-in keywords that filter, organize, group, and calculate data.
They act as modifiers to target exact datasets.

|Clauses|Use|
|-------|----|
|WHERE|To filter records and retrieve only those rows that meet specific conditions|
|LIKE|To search for a specified pattern in a column. Often used combinedly with WHERE clause.|
|GROUP BY|To group rows with the same values in specified columns.|
|ORDER BY|To sort results in ascending or descending order.|
|LIMIT|To restrict the number of rows returned by a query.|

#### WHERE clause
It filters and retrieves only those records that meet specific conditions.

Example 1:
```sql
SELECT Sname, Grade FROM students WHERE Class=10;
```
Example 2:
```sql
UPDATE SET students Class=9 WHERE
ID=5;
```

Example 3:
```sql
DELETE FROM students WHERE SName=‘Suman Adhikari’;
```
#### LIKE clause
It searches for a specified pattern in a column. It uses following wildcard characters: % (percent sign) : Represents zero, one, or multiple characters. _ (underscore) : Represents a single character. Wildcard characters are special symbols used with the LIKE clause to represent unknown parts of a string. They help in searching for data when you don’t know the exact value but know a pattern.

Example 1:
```sql
SELECT FROM SName, Class students WHERE SName LIKE ‘A%’;
```
*The query selects the SName and Class of all students whose names start with the letter “A”. The % wildcard means "any number of characters" after A.*

Example 2:
```sql
UPDATE SET students Class=11 WHERE SName LIKE‘_anish’;
```
*The query updates the Class to 11 for students whose names have exactly six letters and end with "anish", like "Manish" or "Sanish". The _ wildcard represents a single unknown character before "anish".*

Example 3:
```sql
DELETE FROM students WHERE SName LIKE‘%ish’;
```
*The query deletes all student records where the SName ends with "ish", such as "Manish" or "Sanish". The % wildcard means “any characters” before "ish".*