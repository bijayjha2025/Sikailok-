# Tables

## 1. Introduction to HTML Tables

An HTML table is used to display information in **rows and columns**. Tables are useful for presenting student marks, class schedules, timetables, price lists, and other organized information.

For example, a student's marks can be displayed in a table:

| Name | Science | Computer | Math |
|---|---:|---:|---:|
| Binod | 80 | 90 | 85 |
| Biswash | 75 | 85 | 90 |

## 2. Main Tags Used in HTML Tables

The following tags are commonly used to create an HTML table:

| Tag | Meaning / Use |
|---|---|
| `<table>` | Creates a table. |
| `<tr>` | Creates a table row. |
| `<th>` | Creates a table heading cell. |
| `<td>` | Creates a table data cell. |
| `<caption>` | Gives a title or caption to a table. |

### Explanation

- **`<table>`:** Defines the beginning and end of a table.
- **`<tr>`:** Defines a row inside the table.
- **`<th>`:** Defines a heading cell. Its text is usually bold and centered by default.
- **`<td>`:** Defines a normal data cell.
- **`<caption>`:** Adds a title to the table.

## 3. Basic HTML Table Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>My First Table</title>
</head>
<body>

    <h2>Student Information</h2>

    <table border="1">
        <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Age</th>
        </tr>

        <tr>
            <td>Krish</td>
            <td>8</td>
            <td>13</td>
        </tr>

        <tr>
            <td>Thor</td>
            <td>9</td>
            <td>14</td>
        </tr>
    </table>

</body>
</html>
```

### Output

| Name | Class | Age |
|---|---|---:|
| Krish | 8 | 13 |
| Thor | 9 | 14 |

**Explanation:**
- The `<table>` tag creates the table.
- The first `<tr>` creates the heading row.
- The `<th>` tags create the column headings.
- The following `<tr>` tags create additional rows.
- The `<td>` tags contain the actual information.

## 4. Common Table Attributes

Attributes provide additional information or control the appearance of HTML elements.

The following table attributes are commonly found in older HTML examples and textbooks:

| Attribute | Use |
|---|---|
| `border` | Sets the table border thickness. |
| `bgcolor` | Sets the background colour. |
| `width` | Sets the table width. |
| `height` | Sets the table height. |
| `align` | Aligns the table or cell content horizontally. |
| `cellpadding` | Sets the space between cell content and its border. |
| `cellspacing` | Sets the space between table cells. |
| `colspan` | Makes a cell cover multiple columns. |
| `rowspan` | Makes a cell cover multiple rows. |
| `background` | Historically used to specify a background image in some older HTML examples; it is not a standard modern table attribute. |

**Note:** Most of these presentation attributes are outdated in modern HTML. CSS is now used to control table borders, colours, sizes, spacing, and alignment.

## 5. Caption Tag

The `<caption>` tag is used to give a title or heading to a table.

It is placed immediately after the opening `<table>` tag.

### Example

```html
<table border="1">
    <caption>Student Information</caption>

    <tr>
        <th>Name</th>
        <th>Age</th>
    </tr>

    <tr>
        <td>Krish</td>
        <td>13</td>
    </tr>
</table>
```

**Output:**

Student Information

| Name | Age |
|---|---:|
| Krish | 13 |

The caption is displayed above the table by default.

In older HTML examples, the `align` attribute was used to position the caption:

```html
<caption align="bottom">Student Information</caption>
```

- `top`: Places the caption above the table.
- `bottom`: Places the caption below the table.

**Note:** The modern way to position a caption is by using CSS.

## 6. ALIGN Attribute

The `align` attribute controls the horizontal alignment of content inside a table cell in older HTML.

It can have the following values:

| Value | Meaning |
|---|---|
| `left` | Places the content on the left side of the cell. |
| `center` | Places the content in the center of the cell. |
| `right` | Places the content on the right side of the cell. |

### Example

```html
<table border="1">
    <tr>
        <th align="center">Name</th>
        <th align="center">Country</th>
    </tr>

    <tr>
        <td align="left">Krish</td>
        <td align="right">Nepal</td>
    </tr>
</table>
```

**Note:** In modern HTML, CSS `text-align` is used instead.

## 7. VALIGN Attribute

The `valign` attribute controls the vertical alignment of content inside a table cell in older HTML.

It can have the following values:

| Value | Meaning |
|---|---|
| `top` | Places the content at the top of the cell. |
| `middle` | Places the content in the middle of the cell. |
| `bottom` | Places the content at the bottom of the cell. |

**Note:** In modern HTML, CSS `vertical-align` is used instead.

## 8. Cellpadding and Cellspacing

These two attributes are used to control the spacing inside and between table cells in older HTML.

### Cellpadding

`cellpadding` sets the space between the content of a cell and its border.

### Cellspacing

`cellspacing` sets the space between two table cells.

### Example: Table Without and With Cellspacing

```html
<!DOCTYPE html>
<html>
<head>
    <title>Table Spacing</title>
</head>
<body>

    <h3>Table Without Cellspacing</h3>

    <table border="1" width="30%">
        <caption>Without Cellspacing</caption>

        <tr>
            <th>Name</th>
            <th>Language</th>
        </tr>

        <tr>
            <td>Krish</td>
            <td>Hindi</td>
        </tr>

        <tr>
            <td>Thor</td>
            <td>English</td>
        </tr>
    </table>

    <br>

    <h3>Table With Cellspacing</h3>

    <table border="1" width="30%" cellspacing="10">
        <caption>With Cellspacing</caption>

        <tr>
            <th>Name</th>
            <th>Language</th>
        </tr>

        <tr>
            <td>Krish</td>
            <td>Hindi</td>
        </tr>

        <tr>
            <td>Thor</td>
            <td>English</td>
        </tr>
    </table>

</body>
</html>
```

**What to observe:**
- In the first table, the cells are close to each other.
- In the second table, there is more space between the cells because `cellspacing="10"` is used.

## 9. COLSPAN and ROWSPAN Attributes

The `colspan` and `rowspan` attributes are used to merge table cells.

### COLSPAN

The `colspan` attribute allows a single cell to cover two or more columns.

**Example:**

```html
<table border="1">
    <tr>
        <th colspan="2">Student Details</th>
    </tr>

    <tr>
        <td>Name</td>
        <td>Krish</td>
    </tr>
</table>
```

**Output:**

| Student Details |
|---|
| Name | Krish |

The heading "Student Details" covers two columns.

### ROWSPAN

The `rowspan` attribute allows a single cell to cover two or more rows.

**Example:**

```html
<table border="1">
    <tr>
        <th rowspan="2">Name</th>
        <th>Subject</th>
    </tr>

    <tr>
        <td>Science</td>
    </tr>
</table>
```

**Output:**

| Name | Subject |
|---|---|
| | Science |

The heading "Name" covers two rows.

## 10. Example Using Both ROWSPAN and COLSPAN

```html
<!DOCTYPE html>
<html>
<head>
    <title>Rowspan and Colspan</title>
</head>
<body>

    <table border="2" width="70%" height="200">
        <caption>Student Marks</caption>

        <tr align="center">
            <th rowspan="2">Name</th>
            <th colspan="3">Marks</th>
        </tr>

        <tr>
            <th>Science</th>
            <th>Computer</th>
            <th>Math</th>
        </tr>

        <tr>
            <td>Binod</td>
            <td>80</td>
            <td>90</td>
            <td>85</td>
        </tr>

        <tr>
            <td>Biswash</td>
            <td>75</td>
            <td>85</td>
            <td>90</td>
        </tr>

    </table>

</body>
</html>
```

**Output:**

| Name | Marks | | |
|---|---:|---:|---:|
| | Science | Computer | Math |
| Binod | 80 | 90 | 85 |
| Biswash | 75 | 85 | 90 |

**Explanation:**
- `rowspan="2"` makes the Name heading cover two rows.
- `colspan="3"` makes the Marks heading cover three columns.
- These attributes help create organized tables with merged cells.

## 11. Modern Way of Styling HTML Tables Using CSS

Although older HTML attributes are useful to learn, modern websites use CSS to style tables.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Styled Table</title>

    <style>
        table {
            width: 60%;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid black;
            padding: 10px;
            text-align: center;
        }

        th {
            background-color: lightblue;
        }
    </style>
</head>
<body>

    <h2>Student Marks</h2>

    <table>
        <tr>
            <th>Name</th>
            <th>Science</th>
            <th>Computer</th>
        </tr>

        <tr>
            <td>Binod</td>
            <td>80</td>
            <td>90</td>
        </tr>

        <tr>
            <td>Biswash</td>
            <td>75</td>
            <td>85</td>
        </tr>
    </table>

</body>
</html>
```