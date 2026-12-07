# Lists and Its Types
## HTML Lists
A list is used to group related items in an organized way. HTML provides different types of lists to display information on a webpage.

There are **three main types of HTML lists**:
1. Unordered List
2. Ordered List
3. Description List

We can also create a **Nested List** by placing one list inside another list.
---

### a. Unordered List `<ul>`
An unordered list displays items using bullet points. It is used when the order of items does not matter.
- It starts with `<ul>` and ends with `</ul>`.
- Each item is written using the `<li>` tag.
- By default, it displays filled circular bullet points.

**Syntax:**
```html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>
```

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Unordered List</title>
</head>
<body>
    <h2>Computer Devices</h2>
    <ul>
        <li>Radio</li>
        <li>Television</li>
        <li>Laptop</li>
        <li>Mouse</li>
        <li>Monitor</li>
        <li>Speaker</li>
    </ul>
</body>
</html>
```

**Output:**
Computer Devices
- Radio
- Television
- Laptop
- Mouse
- Monitor
- Speaker

#### Changing the Bullet Style
We can change the bullet style of an unordered list using the CSS `list-style-type` property.

Common bullet styles are:
| Value | Description |
|---|---|
| `disc` | Filled circular bullet |
| `circle` | Hollow circular bullet |
| `square` | Square bullet |
| `none` | No bullet |

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Unordered List</title>
</head>
<body>

    <h3>Square Bullets</h3>
    <ul style="list-style-type: square;">
        <li>Radio</li>
        <li>Television</li>
        <li>Laptop</li>
    </ul>

    <h3>Circle Bullets</h3>
    <ul style="list-style-type: circle;">
        <li>Mouse</li>
        <li>Monitor</li>
        <li>Speaker</li>
    </ul>

</body>
</html>
```

**Output:**
Square Bullets
- Radio
- Television
- Laptop

Circle Bullets
- Mouse
- Monitor
- Speaker

*Note: In modern HTML, CSS is used to change bullet styles. Older HTML examples may use the `type` attribute inside `<ul>`, such as `<ul type="square">`, but this method is outdated.*
---

### b. Ordered List `<ol>`
An ordered list displays items in a particular sequence using numbers, letters, or Roman numerals.
- It starts with `<ol>` and ends with `</ol>`.
- Each item is written using the `<li>` tag.
- By default, it displays numbers (1, 2, 3, ...).

**Syntax:**
```html
<ol>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ol>
```

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Ordered List</title>
</head>
<body>
    <h2>Steps to Make Tea</h2>
    <ol>
        <li>Boil water.</li>
        <li>Add tea leaves.</li>
        <li>Add sugar and milk.</li>
        <li>Boil for some time.</li>
        <li>Serve the tea.</li>
    </ol>
</body>
</html>
```

**Output:**
Steps to Make Tea
1. Boil water.
2. Add tea leaves.
3. Add sugar and milk.
4. Boil for some time.
5. Serve the tea.

#### Changing the Numbering Style
We can change the numbering style of an ordered list using the `type` attribute.

Common values are:
| Type | Output |
|---|---|
| `1` | 1, 2, 3, 4, ... |
| `A` | A, B, C, D, ... |
| `a` | a, b, c, d, ... |
| `I` | I, II, III, IV, ... |
| `i` | i, ii, iii, iv, ... |

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Ordered List</title>
</head>
<body>

    <h3>Uppercase Letters</h3>
    <ol type="A">
        <li>Radio</li>
        <li>Television</li>
        <li>Laptop</li>
    </ol>

    <h3>Lowercase Roman Numerals</h3>
    <ol type="i">
        <li>Mouse</li>
        <li>Monitor</li>
        <li>Speaker</li>
    </ol>

</body>
</html>
```

**Output:**
Uppercase Letters
A. Radio  
B. Television  
C. Laptop

Lowercase Roman Numerals
i. Mouse  
ii. Monitor  
iii. Speaker

#### Other Useful Attributes of Ordered Lists
**1. Start Attribute**
The `start` attribute specifies the starting number of an ordered list.

**Example:**
```html
<ol start="5">
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
</ol>
```

**Output:**
5. Apple  
6. Banana  
7. Orange

**2. Reversed Attribute**
The `reversed` attribute displays the list in descending order.

**Example:**
```html
<ol reversed>
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
</ol>
```

**Output:**
3. Apple  
2. Banana  
1. Orange

---

### c. Description List `<dl>`
A description list is used to display a term and its description or definition.

It uses three HTML tags:
| Tag | Description |
|---|---|
| `<dl>` | Defines a description list |
| `<dt>` | Defines a description term |
| `<dd>` | Defines the description or definition |

- `<dl>` starts the description list.
- `<dt>` specifies the term or name.
- `<dd>` specifies the description of that term.

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Description List</title>
</head>
<body>

    <h2>Web Technologies</h2>

    <dl>
        <dt>HTML</dt>
        <dd>Hypertext Markup Language.</dd>
        <dd>It is used to structure a webpage.</dd>

        <dt>CSS</dt>
        <dd>Cascading Style Sheets.</dd>
        <dd>It is used to style a webpage.</dd>

        <dt>JS</dt>
        <dd>JavaScript.</dd>
        <dd>It is used to make a webpage interactive.</dd>
    </dl>

</body>
</html>
```

**Output:**
Web Technologies
**HTML**
  Hypertext Markup Language.
  It is used to structure a webpage.

**CSS**
  Cascading Style Sheets.
  It is used to style a webpage.

**JS**
  JavaScript.
  It is used to make a webpage interactive.

---

### d. Nested List
A nested list means a list inside another list. We can place an unordered list inside an ordered list or an ordered list inside an unordered list.

**Example:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Nested List</title>
</head>
<body>
    <h2>Computer Devices</h2>
    <ol type="I">
        <li>Radio</li>
        <li>Television
            <ul>
                <li>LCD</li>
                <li>LED</li>
                <li>CRT</li>
            </ul>
        </li>
        <li>Laptop
            <ul>
                <li>Brand</li>
                <li>Year</li>
                <li>Weight</li>
            </ul>
        </li>
        <li>Mouse</li>
        <li>Monitor</li>
        <li>Speaker</li>
    </ol>
</body>
</html>
```

**Output:**
Computer Devices
I. Radio
II. Television
   - LCD
   - LED
   - CRT

III. Laptop
   - Brand
   - Year
   - Weight

IV. Mouse

V. Monitor

VI. Speaker

**Note:** A nested list should always be placed inside the `<li>` element of its parent list.

---

## Difference Between Ordered and Unordered Lists
| Ordered List | Unordered List |
|---|---|
| Uses the `<ol>` tag. | Uses the `<ul>` tag. |
| Displays items in a sequence. | Displays items using bullet points. |
| The order of items matters. | The order of items generally does not matter. |
| Uses numbers, letters or Roman numerals. | Uses different bullet styles. |
| Example: Steps to make tea. | Example: List of fruits. |

---