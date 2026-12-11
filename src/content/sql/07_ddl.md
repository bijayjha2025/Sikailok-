# DDL (Data Definition Language)

### What is DDL?
DDL stands for Data Definition Language. It is a group of SQL commands used to define and manage the structure of database objects (like tables, schemas, indexes, and views).

It helps in creating, modifying, and deleting the physical structure of the database. It do not handle data directly; it deals with how data is stored and organized.

> NOTE: When a DDL command is executed, it automatically saves (commits) the changes to the database. Those changes cannot be rolled back (cannot be undone).

### DDL Commands
|Commands|Description|
|--------|-----------|
|CREATE|Creates new database objects like tables, views, or databases|
|ALTER|Changes the structure of an existing table(e.g.,add a column)|
|DROP|Deletes existing database objects like a table or database permanently|
|TRUNCATE|Removes all records from a table but keeps the table structure|
|RENAME|Changes the name of an existing table or column|

## A. CREATE query
The CREATE query is used to create new database objects, such as databases, views, or tables.

### a. Creating a Database
#### Syntax:
```sql
CREATE DATABASE database_name;
```

#### Example:
```sql
CREATE DATABASE school;
```
This command creates a new database named `school`.

### Using a Database
After creating a database, we need to manually select it before we can add tables into it.

For that, we use the USE Command,
#### Syntax:
```sql
USE database_name;
```

#### Example:
```sql
USE school;
```

### b. Creating a Table
After creating a database, we can create tables inside it.

#### Syntax:
```sql
CREATE TABLE table_name (
    column1 datatype,
    column2 datatype,
    column3 datatype
);
```

#### Example:
```sql
CREATE TABLE Students (
    Student_ID INT,
    Name VARCHAR(50),
    Age INT,
    Class INT,
    DOB DATE,
);
```
This command creates a table named `Students` with five columns:
- Student_ID
- Name
- Age
- Class
- DOB

> **Note:** This example creates the table structure only. It does not insert any student records.

To see the table we have created, we can use
describe(DESC table_name) command.

Example: DESC Students;

### Creating Table with Constraints
While making tables, we can also add constraints.
Constraints can be defined as the rules or conditions enforced on data columns to maintain integrity, accuracy and reliability of the data. It prevents invalid data from being entered to the database.
|Constraint|Description|
|----------|-----------|
|PRIMARY KEY|Ensures no duplicate or NULL values are allowed in the specified column|
|FOREIGN KEY|Links one table to another using a key from another table, maintaining data consistency|
|NOT NULL|Prevents columns from having NULL(empty) values|
|UNIQUE|Ensures that all values in a column are different from each other|
|CHECK|Limits the values that can be inserted into a column using specific conditions.|
|DEFAULT|Automatically assigns a predefined value during data insertion|

#### Syntax:
```sql
CREATE TABLE table_name(
    column1 datatype CONSTRAINT,
    column2 datatype CONSTRAINT,
    ........
)
```

#### Example:
```sql
CREATE TABLE Students1(
    ID INT PRIMARY KEY,
    SName VARCHAR(50),
    Class INT,
    DOB DATE
);
```

Another example of adding `NOT NULL` constraint:
```sql
CREATE TABLE Student2(
    ID INT PRIMARY KEY,
    SName VARCHAR(40),
    Class INT NOT NULL,
    DOB DATE
);
```

## B. ALTER query
The ALTER query is used to change/modify the structure of an existing table.
#### Syntax:
```sql
ALTER TABLE table_name
your_alteration columnname datatype
```

### a. Adding a New Column
#### Syntax:
```sql
ALTER TABLE table_name
ADD column_name datatype;
```

#### Example:
```sql
ALTER TABLE Students
ADD GPA DECIMAL(3,2);
```
*This command adds a new column named `GPA` to the Students table.*

> **NOTE**: DECIMAL(precision, scale), precision = total number of allowed digits, scale= number of digits to the right of decimal point

### b. Removing/Deleting a Column
We can remove an existing column using DROP COLUMN.

#### Syntax:
```sql
ALTER TABLE table_name
DROP COLUMN column_name;
```

#### Example:
```sql
ALTER TABLE Students
DROP COLUMN Address;
```
*This command removes the Address column from the Students table.*

### c. Modifying a Column
We can change the data type or size of an existing column using MODIFY.

#### Syntax:
```sql
ALTER TABLE table_name
MODIFY column_name new_datatype;
```

#### Example:
```sql
ALTER TABLE Students
MODIFY Name VARCHAR(100);
```
*This command changes the size of the Name column to allow up to 100 characters.*

### d. Renaming a Column
#### Syntax:
```sql
ALTER TABLE table_name
CHANGE old_column_name new_column_name datatype;
```

#### Example:
```sql
ALTER TABLE Students
CHANGE S_Name Student_Name VARCHAR(100);
```
*This command changes the column name from S_Name to Student_Name*

### e. To remove constraints
#### Syntax:
```sql
ALTER TABLE table_name
DROP CONSTRAINT constraint_name;
```

> For Primary Key, no need to write **DROP CONSTRAINT PRIMARY KEY**, Just Write **DROP PRIMARY KEY**;
Example:
```sql
ALTER TABLE Students1
DROP PRIMARY KEY;
```

##### For removing NOT NULL:
```sql
MODIFY COLUMN column_name
data_type NULL;
```

### f. To add a default value (DEFAULT CONSTRAINT)
#### Syntax:
```sql
ALTER TABLE table_name
MODIFY column_name data_type DEFAULT default_value;
```

#### Example:
```sql
ALTER TABLE students
MODIFY Class INT DEFAULT 10;
```


## C. DROP query
The DROP query is used to permanently delete database objects like a table, database, or views. Once dropped, the objects and its data can't be recovered.

Syntax (to drop a table):
```sql
DROP TABLE table_name;
```

Example:
```sql
DROP TABLE Students;
```
Syntax (to drop a database):
```sql
DROP TABLE database_name;
```

Example:
```sql
DROP TABLE school;
```

> **Important:** DROP commands should be used carefully because the removed database or table may not be recoverable without a backup.

We can rename a table directly by using RENAME TABLE command.
#### Syntax
```sql
RENAME TABLE old_name TO new_table
```

#### Example
```sql
RENAME TABLE students To learners;
```