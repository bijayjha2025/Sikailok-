# div

## 1. Introduction to the `<div>` Tag

The `<div>` tag stands for **division**.

It is a container element used to divide a webpage into different sections or to group HTML elements together.

It helps organize the content of a webpage and makes it easier to apply CSS styles to multiple elements at once.

The `<div>` tag is a **block-level element**, which means:
- It usually starts on a new line.
- It takes up the available width of its parent container by default.
- It can contain other HTML elements such as headings, paragraphs, images, and links.

### Syntax

```html
<div>
    HTML elements go here
</div>
```

The `<div>` tag has an opening tag (`<div>`) and a closing tag (`</div>`).

## 2. Uses of the `<div>` Tag

The `<div>` tag is used for several purposes:

1. **Grouping Content:** It groups related HTML elements together.
2. **Organizing Webpages:** It helps divide a webpage into different sections.
3. **Creating Layouts:** It helps create webpage layouts using CSS.
4. **Applying CSS:** It allows us to apply the same styles to multiple elements.
5. **Managing Content:** It makes webpage content easier to organize and maintain.

## 3. Basic Example of the `<div>` Tag

In this example, we use the `<div>` tag to group a heading and a paragraph together.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Div Tag Example</title>
</head>
<body>

    <div>
        <h2>About HTML</h2>
        <p>
            HTML stands for HyperText Markup Language.
            It is used to create webpages.
        </p>
    </div>

</body>
</html>
```

### Output

**About HTML**

HTML stands for HyperText Markup Language. It is used to create webpages.

**Explanation:**

- The `<div>` tag groups the heading and paragraph together.
- Both elements become part of the same container.
- The `<div>` does not create a visible box by itself.

## 4. Using the `<div>` Tag with CSS

We can use CSS to change the appearance of a `<div>` container.

For example, we can add:
- Background colours.
- Borders.
- Width and height.
- Spacing.
- Text alignment.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Styled Div</title>

    <style>
        div {
            background-color: lightblue;
            width: 300px;
            padding: 20px;
            border: 2px solid black;
        }
    </style>
</head>
<body>

    <div>
        <h2>Welcome!</h2>
        <p>
            This is an example of a div container.
            We can style it using CSS.
        </p>
    </div>

</body>
</html>
```

### Explanation

- `background-color`: Sets the background colour of the container.
- `width`: Sets the width of the container.
- `padding`: Adds space between the content and the border.
- `border`: Adds a border around the container.

## 5. Creating Different Sections of a Webpage Using `<div>`

A webpage can be divided into different sections using multiple `<div>` elements.

For example, a simple webpage may contain:
- Header: Contains the title or logo.
- Navigation: Contains links to other pages.
- Main Content: Contains the main information.
- Footer: Contains copyright information or contact details.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Webpage Layout</title>

    <style>
        div {
            padding: 15px;
            margin: 10px;
        }

        .header {
            background-color: lightblue;
        }

        .navigation {
            background-color: lightgreen;
        }

        .content {
            background-color: lightyellow;
        }

        .footer {
            background-color: lightgray;
        }
    </style>
</head>
<body>

    <div class="header">
        <h1>My Website</h1>
    </div>

    <div class="navigation">
        <a href="#">Home</a> |
        <a href="#">About</a> |
        <a href="#">Contact</a>
    </div>

    <div class="content">
        <h2>Welcome to My Website</h2>
        <p>This is the main content of the webpage.</p>
    </div>

    <div class="footer">
        <p>Copyright 2026. All rights reserved.</p>
    </div>

</body>
</html>
```