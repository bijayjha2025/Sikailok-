# Tables
An HTML table is used to display information in rows and columns. Tables are useful for presenting student marks, class schedules, timetables, price lists, and other organized information.

For example, a student's marks can be displayed in a table:
| Name | Science | Computer | Math |
|---|---:|---:|---:|
| Binod | 80 | 90 | 85 |
| Biswash | 75 | 85 | 90 |

## Main Tags Used in HTML Tables
The following tags are commonly used to create an HTML table:
| Tag | Meaning / Use |
|---|---|
| `<table>` | Creates a table. |
| `<tr>` | Creates a table row. |
| `<th>` | Creates a table heading cell. |
| `<td>` | Creates a table data cell. |
| `<caption>` | Gives a title or caption to a table. |

Explanation
- **`<table>`:** Defines the beginning and end of a table.
- **`<tr>`:** Defines a row inside the table.
- **`<th>`:** Defines a heading cell. Its text is usually bold and centered by default.
- **`<td>`:** Defines a normal data cell.
- **`<caption>`:** Adds a title to the table.

## Basic HTML Table Example
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Table</title>
    <style>
        table {
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid black;
            padding: 8px 12px;
        }
    </style>
</head>
<body>

    <h2>Student Information</h2>

    <table>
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

Output
| Name | Class | Age |
|---|---|---:|
| Krish | 8 | 13 |
| Thor | 9 | 14 |

Explanation:
- The `<table>` tag creates the table.
- The first `<tr>` creates the heading row.
- The `<th>` tags create the column headings.
- The following `<tr>` tags create additional rows.
- The `<td>` tags contain the actual information.

## Common Table Styling with CSS
In modern HTML, structure is written with HTML tags and appearance is controlled with CSS properties:
| CSS Property | Use |
|---|---|
| `border` | Sets the border thickness, style, and colour. |
| `border-collapse` | Merges adjacent cell borders (`collapse`) or keeps them separate (`separate`). |
| `border-spacing` | Sets the space between table cells when borders are separate. |
| `padding` | Sets the space between cell content and its border. |
| `background-color` | Sets the background colour of the table, rows, or cells. |
| `width` / `height` | Sets the table or cell dimensions. |
| `text-align` | Aligns cell content horizontally (`left`, `center`, `right`). |
| `vertical-align` | Aligns cell content vertically (`top`, `middle`, `bottom`). |
| `caption-side` | Positions the table caption (`top` or `bottom`). |

For merging cells across rows or columns, HTML still uses the `colspan` and `rowspan` attributes.

## Caption Tag
The `<caption>` tag is used to give a title or heading to a table. It is placed immediately after the opening `<table>` tag.

### Example
```html
<table>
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

Output:
Student Information
| Name | Age |
|---|---:|
| Krish | 13 |

The caption is displayed above the table by default. Use the CSS `caption-side` property to place it below the table:

```html
<caption style="caption-side: bottom;">Student Information</caption>
```
- `top`: Places the caption above the table.
- `bottom`: Places the caption below the table.

## Horizontal and Vertical Alignment with CSS
Use `text-align` to align content horizontally inside table cells (`left`, `center`, or `right`), and `vertical-align` to align content vertically (`top`, `middle`, or `bottom`).

### Example
```html
<table>
    <tr>
        <th style="text-align: center;">Name</th>
        <th style="text-align: center;">Country</th>
    </tr>

    <tr>
        <td style="text-align: left; vertical-align: middle;">Krish</td>
        <td style="text-align: right; vertical-align: middle;">Nepal</td>
    </tr>
</table>
```

## Cell Padding and Cell Spacing with CSS
Modern CSS uses `padding` for inner cell spacing and `border-spacing` for space between separate cells.

### Example: Table With Padding and Border Spacing
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Table Spacing</title>
    <style>
        table {
            width: 30%;
            border-collapse: separate;
            border-spacing: 10px;
        }
        th, td {
            border: 1px solid black;
            padding: 8px;
        }
    </style>
</head>
<body>

    <h3>Table With Cell Spacing</h3>

    <table>
        <caption>With Border Spacing</caption>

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
- `padding: 8px` adds breathing room inside each cell.
- `border-spacing: 10px` adds space between separate cells.

## COLSPAN and ROWSPAN Attributes
The `colspan` and `rowspan` attributes are used to merge table cells.

### COLSPAN

The `colspan` attribute allows a single cell to cover two or more columns.

Example:
```html
<table>
    <tr>
        <th colspan="2">Student Details</th>
    </tr>

    <tr>
        <td>Name</td>
        <td>Krish</td>
    </tr>
</table>
```

Output:
| Student Details |
|---|
| Name | Krish |

The heading "Student Details" covers two columns.

### ROWSPAN
The `rowspan` attribute allows a single cell to cover two or more rows.
Example:
```html
<table>
    <tr>
        <th rowspan="2">Name</th>
        <th>Subject</th>
    </tr>

    <tr>
        <td>Science</td>
    </tr>
</table>
```

Output:
| Name | Subject |
|---|---|
| | Science |

The heading "Name" covers two rows.

## Example Using Both ROWSPAN and COLSPAN
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rowspan and Colspan</title>
    <style>
        table {
            width: 70%;
            height: 200px;
            border-collapse: collapse;
        }
        th, td {
            border: 2px solid black;
            padding: 8px;
            text-align: center;
        }
    </style>
</head>
<body>

    <table>
        <caption>Student Marks</caption>

        <tr>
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

Output:
| Name | Marks | | |
|---|---:|---:|---:|
| | Science | Computer | Math |
| Binod | 80 | 90 | 85 |
| Biswash | 75 | 85 | 90 |

Explanation:
- `rowspan="2"` makes the Name heading cover two rows.
- `colspan="3"` makes the Marks heading cover three columns.
- These attributes help create organized tables with merged cells.

## Complete Styled Table Example
Modern websites keep HTML for table structure and use CSS to style borders, spacing, colours, and alignment.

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