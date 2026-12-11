# Data Types in Database

## What are Data Types?
Data types define the type of information that can be stored in a column of a database table. For example, a student's name contains text, while their age contains a number. We use different data types to store these values correctly.

## Common Data Types in SQL
Some commonly used data types in SQL are:
1. Numeric Type

|Data types|Description|
|----------|-----------|
|INT|Whole numbers|
|DECIMAL(p,s)|Exact numbers with decimal points. p is the total number of digits, s is the number of digits after the decimal|
|FLOAT|Approximate numbers with decimals (less precise but can store very large or small numbers)|
|SMALLINT|Smaller range of whole numbers|
|BIGINT|Very large whole numbers|

2. Character(Text) Data Types

|Data types| Description|
|----------|------------|
|CHAR(n)| Fixed-length text. Always stores exactly n characters.|
|VARCHAR(n)| Variable-length text up to n characters. More flexible.|
|TEXT| Long blocks of text. Used for storing large paragraphs.|

3. Date and Time

|Data types| Description|
|----------|------------|
|DATE| Stores only the date (e.g., 2047-07-06)|
|TIME| Stores only the time (e.g., 14:30:00)|
|DATETIME| Stores both date and time together.|
|TIMESTAMP| Similar to DATETIME, often used to record events automatically|

4. Boolean Type
Boolean - It stores either TRUE or False.

## Some Examples:
### 1. INT
INT stands for Integer. It is used to store whole numbers without decimal points.
#### Examples:
- 10
- 25
- 100
- 2026
> **Usage:** Age, roll number, quantity and marks.

### 2. VARCHAR
VARCHAR is used to store text or character values of different lengths. It is useful when the length of the text may be different for different records.
#### Examples:
- Ram
- Kathmandu
- Computer Science
> **Usage:** Names, addresses and email addresses.

### 3. CHAR
CHAR is used to store text with a fixed length.
#### Example:
A country code such as `NP` can be stored using CHAR(2).

### 4. DATE
DATE is used to store dates.
#### Example: `2026-05-15`
The standard MySQL DATE format is `YYYY-MM-DD`.
> **Usage:** Date of birth, admission date and other dates.

### 5. DATETIME
DATETIME is used to store both date and time.
#### Example: `2026-05-15 10:30:00`
> **Usage:** Appointment time, registration time and event schedules.

### 6. DECIMAL
DECIMAL is used to store numbers that contain decimal points accurately.
#### Examples:
- 125.50
- 45.75
- 99.99
> **Usage:** Prices, measurements and financial values.

### 7. BOOLEAN
BOOLEAN is used to represent two possible values: TRUE or FALSE. In MySQL, BOOLEAN is treated as a synonym for TINYINT(1).
> **Usage:** To represent whether a student is active or inactive.

### 8. TEXT
TEXT is used to store longer pieces of text.
#### Examples:
- A product description.
- A student's address details.
- A short paragraph.

## Choosing the Correct Data Type
Choosing the correct data type is important because it helps us store information properly.
For example, consider a student table:
| Column Name | Suitable Data Type |
|---|---|
| student_id | INT |
| student_name | VARCHAR(50) |
| age | INT |
| date_of_birth | DATE |
| admission_time | DATETIME |
| fee | DECIMAL(10,2) |
| address | TEXT |

> **Note:** A telephone number is generally stored as VARCHAR rather than INT because it may contain country codes, leading zeros or symbols.