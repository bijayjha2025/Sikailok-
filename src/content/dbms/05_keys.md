# Keys in Database

## What are Keys in a Database?
Keys are special fields/attributes/columns or combinations of these, used to identify records and establish relationships between tables, and maintain accurate data in a database. There are different types of keys in databases.

#### First, let's understand this table:
*Student*
| Student_ID | Roll_No | Name | Email | Class_ID | Phone |
|------------|---------|------|-------|----------|------------|
| 1011 | 11 | Ricky | ricky@gmail.com | 10A | 9800000001 |
| 1021 | 12 | Patrick | pat@gmail.com | 10A | 9800000002 |
| 1031 | 13 | Marsh | marsh@gmail.com | 10B | 9800000003 |
| 1041 | 14 | Warner | warner@gmail.com | 10B | 9800000004 |

Here:
- Each row represents one student.
- Each column represents an attribute (information about a student).
- Student_ID is unique for every student.
- Roll_No is also unique within the school.

-------

#### Now, let's understand the different types of keys.
### a. Primary Key
A *Primary Key* is a column (or combination of columns) that uniquely identifies each record in a table. For example, Student_ID is the primary key because every student has a different Student_ID.
| Student_ID (Primary Key) | Name |
|--------------------------|------|
| 1011 | Ricky |
| 1021 | Patrick |
| 1031 | Marsh |
| 1041 | Warner |

Important characteristics:
- Every record must have a unique primary key.
- It cannot contain NULL (empty) values.
- A table can have only one primary key constraint.

> Real-life analogy: A student ID card number. Every student has a different ID number, so the school can identify each student easily.

### b. Candidate Key

A *Candidate Key* is any column, or combination of columns, that can uniquely identify each record in a table.

In our Student Table:
- Student_ID uniquely identifies each student.
- Roll_No uniquely identifies each student.
- Email also uniquely identifies each student (assuming every student has a different email).

*Therefore, Student_ID, Roll_No, and Email are all candidate keys.*

> Important: A candidate key is a possible choice for becoming the primary key.

> Real-life analogy: A student can be identified using their school ID number, roll number, or unique email address. Each can identify the same student independently.

### c. Alternate Key
An *Alternate Key* is a candidate key that is not selected as the primary key.

Suppose we select Student_ID as our primary key.
Then:
- Student_ID → Primary Key
- Roll_No → Alternate Key
- Email → Alternate Key

> Important: Every alternate key is a candidate key, but it is not selected as the primary key.

> Real-life analogy: If the school chooses the student ID number as its main identification method, the roll number and email remain alternative ways to identify the student.

### d. Foreign Key
A *Foreign Key* is a column in one table that refers to a primary key (or another eligible unique key) in another table.

Let's create another table.
#### Class table
| Class_ID (Primary Key) | Class_Name |
|------------------------|------------|
| 10A | Grade 10 A |
| 10B | Grade 10 B |

Now, look at our Student Table:
| Student_ID | Name | Class_ID |
|------------|------|----------|
| 1011 | Ricky | 10A |
| 1021 | Patrick | 10A |
| 1031 | Marsh | 10B |
| 1041 | Warner | 10B |

Here:
- Class_ID in the `Class table` is the Primary Key.
- Class_ID in the `Student table` is the Foreign Key.

> The Foreign Key connects the two tables and tells us which class each student belongs to.

Important characteristics:
- A foreign key connects two tables.
- It helps maintain relationships between tables.
- Its values must match an existing referenced key value or be NULL, if NULL is permitted.

> Real-life analogy: Think of a student's class ID as a reference to the class register. Instead of writing all class details repeatedly for every student, we use the class ID to connect the information.

### e. Composite Key
A *Composite Key* is a key made by combining two or more columns to uniquely identify a record. Imagine a student can enroll in multiple subjects.

#### Student_Subject
| Student_ID | Subject_ID | Marks |
|------------|------------|-------|
| 1011 | S01 | 85 |
| 1011 | S02 | 90 |
| 1021 | S01 | 78 |
| 1021 | S02 | 88 |

Here:
- Student_ID alone cannot uniquely identify a record because one student can study multiple subjects.
- Subject_ID alone cannot uniquely identify a record because multiple students can study the same subject.
- Together, Student_ID and Subject_ID uniquely identify each record.

*Therefore, (Student_ID, Subject_ID) is a Composite Key.*

> Real-life analogy: Imagine identifying a student's subject result. You need both the student's ID and the subject ID to identify the exact result.

### f. Super Key
A *Super Key* is any column or combination of columns that can uniquely identify a record in a table.

Using our Student Table, possible super keys include:
- Student_ID
- Roll_No
- Email
- Student_ID + Name
- Student_ID + Email
- Roll_No + Name

*All these combinations can uniquely identify a student.*

> **Important:** A super key may contain extra attributes that are not necessary for identifying a record.

> Real-life analogy: You can identify a student using their ID number alone. You can also identify them using their ID number along with their name. Both work, but the second contains extra information.

### g. Unique Key
A *Unique Key* is a constraint that ensures that the values in a column, or combination of columns, are not duplicated.

For example, we can apply a Unique Key constraint to the Email column.
| Student_ID | Name | Email |
|------------|------|-------|
| 1011 | Ricky | ricky@gmail.com |
| 1021 | Patrick | pat@gmail.com |
| 1031 | Marsh | marsh@gmail.com |
| 1041 | Warner | warner@gmail.com |

If someone tries to insert another student using `ricky@gmail.com`, the database will reject the duplicate value.

Important characteristics:
- It prevents duplicate values.
- A table can have multiple UNIQUE constraints.
- NULL handling depends on the database system.

> Real-life analogy: Every student must register with a different email address. Two students cannot use the same email address.

### h. Natural Key

A *Natural Key* is a key that uses real-world information to identify a record.
For example:
- Email address
- Citizenship number
- Passport number

In our Student Table, Email can act as a Natural Key because it is real-world information that can uniquely identify a student.

> **Important:** A natural key already has meaning outside the database. It is not created just for database identification.

> Real-life analogy: Your citizenship number is an actual identification number used outside the database. It is not created just for database purposes.

### i. Surrogate Key
A *Surrogate Key* is an artificially created key used only to identify records in a database.

For example:
| Student_ID | Name |
|------------|------|
| 1011 | Ricky |
| 1021 | Patrick |
| 1031 | Marsh |
| 1041 | Warner |

Here, Student_ID is a Surrogate Key if it is generated by the database or application instead of being taken from real-world information.

Important characteristics:
- It is artificially generated.
- It does not usually carry real-world meaning.
- It is mainly used to uniquely identify records.

> Real-life analogy: A school gives every student a unique admission ID, even though the student already has a name and other identification details.

## Why are Keys Important?
Keys are important because they:
1. Help identify records uniquely.
2. Prevent duplicate primary key values.
3. Connect different tables.
4. Maintain relationships between related information.
5. Help maintain data accuracy and consistency.
6. Make it easier to find and retrieve specific records.
7. Help organize data properly and reduce unnecessary duplication.