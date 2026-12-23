# Text Formatting
## Introduction to HTML Text Formatting
HTML provides different elements to format and organize text on a webpage. Text formatting is used to make webpage content more attractive, readable and meaningful.
We can use HTML formatting elements to:
1. Make text bold.
2. Make text italic.
3. Underline text.
4. Highlight important text.
5. Display deleted or inserted text.
6. Display mathematical and chemical expressions using subscript and superscript.
---
## Text Formatting Elements
Some commonly used HTML text formatting elements are:
| Tag | Description |
|---|---|
| `<b>` | It displays text in bold. |
| `<strong>` | It indicates important text. |
| `<i>` | It displays text in italic. |
| `<em>` | It emphasizes text. |
| `<u>` | It underlines text. |
| `<mark>` | It highlights text. |
| `<small>` | It displays smaller text. |
| `<del>` | It displays deleted text with a line through it. |
| `<ins>` | It displays inserted text with an underline. |
| `<sub>` | It displays subscript text. |
| `<sup>` | It displays superscript text. |

### 1. Bold Text `<b>`
The `<b>` tag is used to display text in bold.
Example:
```html
<p>This is <b>bold text</b>.</p>
```

Output:
This is **bold text**.

### 2. Strong Text `<strong>`
The `<strong>` tag is used to indicate that some text is important. Browsers usually display it in bold.

Example:
```html
<p><strong>Warning!</strong> Do not touch electrical wires.</p>
```

Output:
**Warning!** Do not touch electrical wires.

### 3. Italic Text `<i>`
The `<i>` tag is used to display text in italic style.
Example:
```html
<p>This is <i>italic text</i>.</p>
```

Output:
This is *italic text*.

### 4. Emphasized Text `<em>`
The `<em>` tag is used to emphasize a particular word or sentence. Browsers usually display it in italic.

Example:
```html
<p>You <em>must</em> complete your homework.</p>
```

Output:
You *must* complete your homework.

### 5. Underlined Text `<u>`
The `<u>` tag is used to underline text.

Example:
```html
<p>This is <u>underlined text</u>.</p>
```

### 6. Highlighted Text `<mark>`
The `<mark>` tag is used to highlight important or relevant text.

Example:
```html
<p>HTML is a <mark>markup language</mark>.</p>
```

### 7. Small Text `<small>`
The `<small>` tag is used to display text in a smaller font size than the surrounding text.

Example:
```html
<p>Welcome to HTML.</p>
<p><small>This is a small text.</small></p>
```

### 8. Deleted Text `<del>`
The `<del>` tag is used to display text that has been deleted. Browsers usually display a line through the text.

Example:
```html
<p>Price: <del>Rs. 1000</del> Rs. 800</p>
```

**Output:**
Price: ~~Rs. 1000~~ Rs. 800

### 9. Inserted Text `<ins>`
The `<ins>` tag is used to display text that has been inserted into a document. Browsers usually display an underline below the text.

Example:
```html
<p>My favourite color is <del>Red</del> <ins>Blue</ins>.</p>
```

**Output:**
My favourite color is ~~Red~~ <u>Blue</u>.

### 10. Subscript Text `<sub>`
The `<sub>` tag is used to display text slightly below the normal text line. It is commonly used in chemical formulas.

Example:
```html
<p>Water = H<sub>2</sub>O</p>
<p>Carbon Dioxide = CO<sub>2</sub></p>
```

Output:
Water = H₂O
Carbon Dioxide = CO₂

### 11. Superscript Text `<sup>`
The `<sup>` tag is used to display text slightly above the normal text line. It is commonly used in mathematical expressions and powers.

Example:
```html
<p>Square of a = a<sup>2</sup></p>
<p>Cube of a = a<sup>3</sup></p>
```

Output:
Square of a = a²
Cube of a = a³
---

## The `<br>` Element
The `<br>` element is used to insert a line break in a webpage. It moves the following text to a new line.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Line Break</title>
</head>
<body>
    <p>
        My name is Ram.<br>
        I study in Grade 8.<br>
        I live in Nepal.
    </p>
</body>
</html>
```

Output:
My name is Ram.  
I study in Grade 8.  
I live in Nepal.
---

## The `<hr>` Element
The `<hr>` element is used to create a horizontal line between different sections of a webpage. It represents a thematic break or change in topic.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Horizontal Line</title>
</head>
<body>
    <h2>Introduction to HTML</h2>
    <p>HTML is used to create web pages.</p>
    <hr>
    <h2>Introduction to CSS</h2>
    <p>CSS is used to style web pages.</p>
</body>
</html>
```

### Changing the Appearance of the Horizontal Line
We can use CSS to change the color, width and thickness of a horizontal line.

Example:
```html
<hr style="background-color: grey; height: 4px; border: none; width: 100%;">
```
Here:
- `background-color` changes the color of the line.
- `height` specifies the thickness of the line.
- `width` specifies the width of the line.
- `border: none` removes the default border.

> **Note:** Always use CSS to style `<hr>` elements for consistent appearance across modern browsers.

---

## Scrolling Text with CSS Animations
To create smooth scrolling text or banner effects on modern webpages, use CSS `@keyframes` animations together with `transform: translateX(...)`.

Example:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Scrolling Text with CSS</title>
    <style>
        .banner {
            overflow: hidden;
            white-space: nowrap;
        }

        .banner p {
            display: inline-block;
            padding-left: 100%;
            animation: scroll-left 10s linear infinite;
        }

        @keyframes scroll-left {
            from {
                transform: translateX(0);
            }
            to {
                transform: translateX(-100%);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .banner p {
                animation: none;
                padding-left: 0;
            }
        }
    </style>
</head>
<body>
    <div class="banner">
        <p>Welcome to HTML!</p>
    </div>
</body>
</html>
```

Output:
The text "Welcome to HTML!" scrolls smoothly from right to left across the webpage.

### Common Animation Properties
| Property | Description |
|---|---|
| `@keyframes` | Defines the start, middle, and end positions of the animation. |
| `animation-duration` | Controls how fast the text moves (for example, `10s`). |
| `animation-timing-function` | Controls the speed curve (for example, `linear` for steady movement). |
| `animation-iteration-count` | Controls how many times it repeats (`infinite` repeats continuously). |
| `prefers-reduced-motion` | Respects users who prefer less motion on screen. |

> **Note:** CSS animations are the practical standard today because they work smoothly across modern browsers, support responsive layouts, and respect accessibility preferences such as `prefers-reduced-motion`.
---

## Complete Example of HTML Text Formatting
The following program demonstrates different text formatting elements together.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Formatting</title>
</head>
<body>

    <h1>HTML Text Formatting</h1>

    <p>Normal text</p>

    <p><b>Bold text</b></p>

    <p><strong>Important text</strong></p>

    <p><i>Italic text</i></p>

    <p><em>Emphasized text</em></p>

    <p><u>Underlined text</u></p>

    <p><mark>Highlighted text</mark></p>

    <p><small>Small text</small></p>

    <p><del>Deleted text</del></p>

    <p><ins>Inserted text</ins></p>

    <p>Water = H<sub>2</sub>O</p>

    <p>Mathematics = a<sup>2</sup> + b<sup>2</sup></p>

    <hr>

    <p>First line.<br>Second line.</p>

</body>
</html>
```