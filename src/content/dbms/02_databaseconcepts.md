# Basic Database Concepts
## Data
Data refers to raw facts and figures that have not yet been processed or organized into meaningful information.
Data can be in the form of numbers, words, symbols or other values.

Example:
`Ram, 15, 85, Grade 10`

These values are individual pieces of data. By themselves, they may not clearly explain what they represent.

## Information
Information is data that has been processed, organized or arranged in a meaningful way. It helps us understand something or make decisions.

Example:
"Ram is 15 years old and scored 85 marks in his examination."
*This statement gives us meaningful information.*

## Comparison between Data and Information
| Data | Information |
|---|---|
| It consists of raw, unprocessed facts or figures. | It is processed and meaningful data. |
| It may not have a clear meaning by itself. | It provides a clear meaning. |
| It can be numbers, text, symbols, images etc.| It is in the form of data that is analyzed and structured|
| It is used to produce information. | It helps us understand and make decisions. |
| Example: 85, Ram, 10 | Example: Ram scored 85 marks in Grade 10. |

## Database
A database is an organized collection of related data stored electronically so that it can be easily accessed, managed and updated. For example, a school database may contain information about students, teachers, classes and examination results. Similarly, a business database may contain information about orders, transactions, and generated revenue.

Unlike a traditional file where data is stored and managed manually, often using physical storage methods like paperrecords or file cabinets, a computerized database uses digital technology to store, retrieve, and manage data, offering faster and more efficient operations.

## DBMS (Database Management System)
DBMS stands for Database Management System. It is an application software that helps users create, store, organize, access and manage data in a database. In simple words, a DBMS acts as a tool between users and the database.

Examples of DBMS:
- MySQL
- Microsoft Access
- Oracle Database
- PostgreSQL
- SQLite
- MongoDB

## Difference Between Database and DBMS
| Database | DBMS |
|---|---|
| It is a systematic collection of data. | It is application software used to manage a database. |
| It stores information. | It helps create, access and manage information. |
| Example: A school student database. | Example: MySQL. |

## Features of DBMS 
1. Data storage: A DBMS stores data in tables (rows and columns) where each piece of information has a specific place.
2. Data retrieval: It allows us to quickly retrieve/read data using commands.
3. Data manipulation: It allows us to perform actions like adding, deleting, and updating data.
4. Data integrity: It ensures that the data is consistent and follows certain rules. For example, it won’t allow an incorrect phone number format in a database. This is maintained using constraints.
5. Data redundancy control: DBMS minimizes data duplication by centralizing data storage and promoting normalization, ensuring that data is not repeated unnecessarily.
6. Security: The DBMS controls who can access the data and what actions they can perform on it, making sure sensitive information is protected.
7. Data backup and recovery: It ensures that our data is safe and can be recovered in case of any accidental loss.
8. Database views: It allows us to create different views of a database, which we can share to other. For example, in mobile banking, users are given access to inquire about their accounts only.

## Benefits of DBMS
- Easy data storage and retrieval
- Reduces data redundancy
- Ensures data consistency and accuracy
- Allows multiple user access
- Supports data backup and recovery

## Challenges of DBMS
- Requires technical knowledge to manage
- Initial setup cost can be high.
- Data security risks if not properly managed.
- Complex systems may need regular maintenance.
- Performance may be slow with very large data.

## Relational Database Management System (RDBMS)
Relational Database Management System is a type of DBMS that stores data in rows and columns. Each table is linked to others through common fields, making it easier to organize and manage related information. MySQL, Oracle, PostgreSQL, and Microsoft SQL Server are some examples.


## Introduction to SQL
SQL stands for Structured Query Language. It is a language used to communicate with databases. We use SQL commands to create tables, insert data, search for records, update information and delete records.

## Recent Trends and Technologies in DBMS
1. *Cloud database*: A cloud database is a database that is stored and accessed through the internet connections using cloud computing services instead of being stored and maintained entirely on a local computer or physical server. Examples of Cloud Database Services are Firebase, Amazon RDS, MongoDB Atlas, Microsoft Azure SQL Datbase.

2. *NoSQL database*: NoSQL stands for Not Only SQL. It is a type of database that stores and manages data without following the traditional table-based structure. It stores data in different formats, such as documents, key-value pairs, graphs. It is more flexible compared to SQL database. Some examples are: Redis, MongoDB, Apache Cassandra.

3. *In-Memory database*: An In-Memory Database (IMDB) is a type of database that stores data primarily in the computer's main memory (RAM) instead of storing it on devices like hard disks or SSDs. It can process information very quickly. Redis, Apache Ignite, Memcached are some examples.

4. *Distributed database*: A Distributed Database is a type of database in which data is stored across multiple computers or servers connected through a network, but users can access and manage the data as if it were a single database. Example: CockroachDB, Google Spanner.