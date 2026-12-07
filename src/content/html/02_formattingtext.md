# Text Formatting

## Introduction to HTML Text Formatting

HTML provides different elements to format and organize text on a webpage.

Text formatting is used to make webpage content more attractive, readable and meaningful.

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
| `<b>` | Displays text in bold. |
| `<strong>` | Indicates important text. |
| `<i>` | Displays text in italic. |
| `<em>` | Emphasizes text. |
| `<u>` | Underlines text. |
| `<mark>` | Highlights text. |
| `<small>` | Displays smaller text. |
| `<del>` | Displays deleted text with a line through it. |
| `<ins>` | Displays inserted text with an underline. |
| `<sub>` | Displays subscript text. |
| `<sup>` | Displays superscript text. |

### 1. Bold Text `<b>`

The `<b>` tag is used to display text in bold.

**Example:**

```html
<p>This is <b>bold text</b>.</p>
```

**Output:**

This is **bold text**.

### 2. Strong Text `<strong>`

The `<strong>` tag is used to indicate that some text is important. Browsers usually display it in bold.

**Example:**

```html
<p><strong>Warning!</strong> Do not touch electrical wires.</p>
```

**Output:**

**Warning!** Do not touch electrical wires.

### 3. Italic Text `<i>`

The `<i>` tag is used to display text in italic style.

**Example:**

```html
<p>This is <i>italic text</i>.</p>
```

**Output:**

This is *italic text*.

### 4. Emphasized Text `<em>`

The `<em>` tag is used to emphasize a particular word or sentence. Browsers usually display it in italic.

**Example:**

```html
<p>You <em>must</em> complete your homework.</p>
```

**Output:**

You *must* complete your homework.

### 5. Underlined Text `<u>`

The `<u>` tag is used to underline text.

**Example:**

```html
<p>This is <u>underlined text</u>.</p>
```

**Output:**

This is underlined text.

### 6. Highlighted Text `<mark>`

The `<mark>` tag is used to highlight important or relevant text.

**Example:**

```html
<p>HTML is a <mark>markup language</mark>.</p>
```

**Output:**

HTML is a highlighted markup language.

### 7. Small Text `<small>`

The `<small>` tag is used to display text in a smaller font size than the surrounding text.

**Example:**

```html
<p>Welcome to HTML.</p>
<p><small>This is a small text.</small></p>
```

**Output:**

Welcome to HTML.

This is a small text.

### 8. Deleted Text `<del>`

The `<del>` tag is used to display text that has been deleted. Browsers usually display a line through the text.

**Example:**

```html
<p>Price: <del>Rs. 1000</del> Rs. 800</p>
```

**Output:**

Price: ~~Rs. 1000~~ Rs. 800

### 9. Inserted Text `<ins>`

The `<ins>` tag is used to display text that has been inserted into a document. Browsers usually display an underline below the text.

**Example:**

```html
<p>My favourite color is <del>Red</del> <ins>Blue</ins>.</p>
```

**Output:**

My favourite color is ~~Red~~ <u>Blue</u>.

### 10. Subscript Text `<sub>`

The `<sub>` tag is used to display text slightly below the normal text line.

It is commonly used in chemical formulas.

**Example:**

```html
<p>Water = H<sub>2</sub>O</p>
<p>Carbon Dioxide = CO<sub>2</sub></p>
```

**Output:**

Water = H₂O

Carbon Dioxide = CO₂

### 11. Superscript Text `<sup>`

The `<sup>` tag is used to display text slightly above the normal text line.

It is commonly used in mathematical expressions and powers.

**Example:**

```html
<p>Square of a = a<sup>2</sup></p>
<p>Cube of a = a<sup>3</sup></p>
```

**Output:**

Square of a = a²

Cube of a = a³

---

## Difference Between `<b>` and `<strong>`

| `<b>` | `<strong>` |
|---|---|
| Used to display text in bold. | Used to indicate important text. |
| Mainly changes the appearance of text. | Gives semantic importance to the text. |
| Does not indicate extra importance by itself. | Indicates strong importance. |

**Note:** Both tags usually display text in bold in a web browser.

## Difference Between `<i>` and `<em>`

| `<i>` | `<em>` |
|---|---|
| Used to display text in italic. | Used to emphasize text. |
| Mainly changes the appearance of text. | Gives emphasis to the text. |
| Does not indicate emphasis by itself. | Indicates emphasis in the sentence. |

**Note:** Both tags usually display text in italic in a web browser.

---

## The `<br>` Element

The `<br>` element is used to insert a line break in a webpage.

It moves the following text to a new line.

**Example:**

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

**Output:**

My name is Ram.  
I study in Grade 8.  
I live in Nepal.

**Note:** The `<br>` element is an empty element. It does not require a closing tag.

---

## The `<hr>` Element

The `<hr>` element is used to create a horizontal line between different sections of a webpage.

It represents a thematic break or change in topic.

**Example:**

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

**Output:**

## Introduction to HTML

HTML is used to create web pages.

---

## Introduction to CSS

CSS is used to style web pages.

### Changing the Appearance of the Horizontal Line

We can use CSS to change the color, width and thickness of a horizontal line.

**Example:**

```html
<hr style="background-color: grey; height: 4px; border: none; width: 100%;">
```

Here:
- `background-color` changes the color of the line.
- `height` specifies the thickness of the line.
- `width` specifies the width of the line.
- `border: none` removes the default border.

**Note:** Older HTML examples may use attributes such as `color`, `size`, `width` and `align` inside the `<hr>` tag. These are outdated in modern HTML. CSS should be used for styling.

---

## The `<marquee>` Element

The `<marquee>` element was traditionally used to create scrolling text or images on a webpage.

It makes the text move horizontally or vertically.

**Example:**

```html
<!DOCTYPE html>
<html>
<head>
    <title>Marquee Example</title>
</head>
<body>

    <marquee direction="right">
        I am scrolling text.
    </marquee>

</body>
</html>
```

**Output:**

The text "I am scrolling text." moves from left to right across the webpage.

### Direction Attribute

The `direction` attribute specifies the direction in which the text moves.

Common values are:

| Value | Description |
|---|---|
| `left` | Moves text from right to left. |
| `right` | Moves text from left to right. |
| `up` | Moves text from bottom to top. |
| `down` | Moves text from top to bottom. |

**Example:**

```html
<marquee direction="left">
    Welcome to My Website!
</marquee>

<marquee direction="right">
    Welcome to HTML!
</marquee>
```

**Other Attributes:**

| Attribute | Description |
|---|---|
| `direction` | Specifies the direction of movement. |
| `scrollamount` | Specifies the movement speed. |
| `scrolldelay` | Specifies the delay between movements. |
| `behavior` | Specifies the scrolling behavior, such as scroll, slide or alternate. |

**Note:** The `<marquee>` element is obsolete and should not be used in modern websites. CSS animations are preferred for scrolling effects. However, it may be useful to recognize this tag when studying older HTML examples.

---

## Complete Example of HTML Text Formatting

The following program demonstrates different text formatting elements together.

**Example:**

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

**Output:**

# HTML Text Formatting

Normal text

**Bold text**

**Important text**

*Italic text*

*Emphasized text*

Underlined text

Highlighted text

<small>Small text</small>

~~Deleted text~~

<u>Inserted text</u>

Water = H₂O

Mathematics = a² + b²

---

First line.  
Second line.

---
