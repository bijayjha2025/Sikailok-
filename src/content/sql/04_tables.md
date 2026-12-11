# Understanding Database Tables
## What is a Table?
A table is a collection of related data arranged in rows and columns inside a database. Tables help us organize information so that it can be easily understood, searched and managed. For example, a school can create a table to store information about its students.

## Example: Student Table
| Student_ID | Name | Class | Age |
|---|---|---|---|
| 1 | Aarav | 10 | 15 |
| 2 | Sam | 10 | 14 |
| 3 | Arohan | 9 | 14 |
| 4 | Sita | 10 | 15 |

## What is a Row?
A row is a horizontal arrangement of data in a table. It contains all the information about one particular record.

For example, in the Student table, the following is one row:
| Student_ID | Name | Class | Age |
|---|---|---|---|
| 1 | Aarav | 10 | 15 |

This row contains the complete details of one student.
>>> A row is also called a **record**.

## What is a Column?
A column is a vertical arrangement of data in a table. It represents a particular type of information about all the records.
For example, the `Name` column contains the names of all students.
>>> A column is also called a **field**.

## Difference Between Rows and Columns
| Row | Column |
|---|---|
| It is arranged horizontally. | It is arranged vertically. |
| It represents one complete record. | It represents one type of information. |
| It contains values for different fields. | It contains values for the same field. |
| Also called a record. | Also called a field. |

## What is a Record?
A record is a complete set of related information about one person, object or item in a table. For example, all the details of a student, such as their ID, name, class and age, together form one record. Or, all the details of a product, such as their product_id, category, and price, form a record.

> **Note that**: In a database, a tuple is also a single row (or record) in a table. It represents one complete set of related data values for a specific item or entity, such as a single customer or a student.

## What is a Field?
A field is a single category of information in a database table. For example, Student_ID, Name, Class and Age are fields in the student table. Also, Product_ID, Category, and Price are fields in the employee table.

## What is an Attribute?
In a database, an attribute is a property or characteristic that describes an entity (a real-world object or concept). In the above student table, Student_ID, Name, Class, and Age are the attribute of entity students.

## What is an Entity?
An entity in DBMS represents a real-world object or concept that can be uniquely identified and stored in a database. It can be a physical object like a car, person, student or something that does not exists physically like bank_details, identity_number. A student, An employee, or bank a/c, etc. all are entities.

## What is a Domain?
In a database, a domain is the set of all permissible(allowed), valid values that a specific column (attribute) is allowed to hold. It defines both the data type (such as integer, text, or date) and any validation rules (constraints) that ensure data accuracy and consistency.