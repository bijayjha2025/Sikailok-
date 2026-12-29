# Introduction to MySQL
## What is MySQL?
MySQL is a popular relational database management system (RDBMS) used to store, organize and manage data. It uses SQL (Structured Query Language) to communicate with databases. It was developed by a Swedish company called MySQL AB, and it is now maintained by Oracle Corporation. 

MySQL is commonly used in websites/web development, applications, banking systems and many other computer-based systems.

## Features of MySQL
Some important features of MySQL are:
1. *Easy to Use:* It is relatively easy to learn and work with.
2. *Fast:* It can handle database operations quickly.
3. *Secure:* It provides features to protect stored information.
4. *Reliable:* It is widely used for managing important data.
5. *Open Source:* MySQL Community Edition is available for free.
6. *Cross-Platform:* It can work on different operating systems.

## What is a Database in MySQL?
In MySQL, a database is a collection of related tables that store information in an organized way. For example, a school may create a database named `SchoolDB` to store information about students, teachers and examination results. A database can contain multiple tables.

## What is a Table in MySQL?
A table is used to store information in rows and columns. For example, a `Students` table may contain the following information:
| Student_ID | Name | Class |
|---|---|---|
| 1 | Aarav | 10 |
| 2 | Sita | 10 |
| 3 | Rohan | 9 |

Each row represents a student, while each column represents a particular type of information.

## What is a Query?
A query is a request given to a database to perform a particular task or retrieve specific information. In MySQL, we write queries using SQL commands.

Example:
```sql
SELECT * FROM Students;
```
This query displays all the records stored in the Students table.

Another example:
```sql
SELECT Name FROM Students;
```
This query displays only the names of students.

## What is a Report?
A report is an organized presentation of information collected from a database. Reports help users understand information easily.

For example, a school can prepare:
- A list of all students.
- A list of students in Grade 10.
- A report showing students' examination marks.
- A report showing the total number of students.

Reports can be displayed on a screen, printed or saved as files.

> **Note:** MySQL stores and retrieves data. Reports can be prepared using database applications or other reporting tools.

## Basic Steps to Work with MySQL
To work with MySQL, we generally follow these steps:
1. Install or access MySQL.
2. Open a MySQL client or database management tool.
3. Create a database.
4. Create tables inside the database.
5. Insert information into the tables.
6. Retrieve and manage the stored information.