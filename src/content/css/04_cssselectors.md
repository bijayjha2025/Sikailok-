# CSS Selectors
CSS selectors are used to select HTML elements that we want to style. They help us tell the browser which part of a webpage should receive a particular design.

### a. Element Selector
An element selector is used to select HTML elements by their tag names.

For example, if we want to change the color of all paragraphs, we can use the p selector.
```html
Example:
<!DOCTYPE html>
<html>
<head>
    <title>Element Selector</title>
    <style>
        p {
            color: blue;
        }
    </style>
</head>
<body>

    <p>This is the first paragraph.</p>
    <p>This is the second paragraph.</p>

</body>
</html>
```
**Output:**
![elementselector](/screenshots/css/elementselector.png)

> Remember: An element selector applies the same style to all elements with that tag name.

### b. ID Selector
An ID selector is used to style one particular HTML element. An ID is given to an HTML element using the id attribute. In CSS, we use the hash symbol (#) followed by the ID name.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>ID Selector</title>
    <style>
        #heading {
            color: red;
            text-align: center;
        }
    </style>
</head>
<body>

    <h1 id="heading">Welcome to My Website</h1>
    <p>This is a simple webpage.</p>

</body>
</html>
```

**Output:**
![idselector](/screenshots/css/idselector.png)

> Remember: An ID should be unique. It should not be used for multiple elements on the same page.

### c. Class Selector
A class selector is used to apply the same style to multiple HTML elements. We give a class name to an HTML element using the class attribute. In CSS, we use a dot (.) followed by the class name.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Class Selector</title>
    <style>
        .highlight {
            color: green;
            font-size: 20px;
        }
    </style>
</head>
<body>

    <p class="highlight">This paragraph is highlighted.</p>
    <h2 class="highlight">This heading is also highlighted.</h2>
    <p>This paragraph has no special style.</p>

</body>
</html>
```
**Output:**
![classselector](/screenshots/css/classselector.png)

> Remember: The same class can be used for many HTML elements.

### d. Universal Selector
The universal selector is used to select all HTML elements on a webpage. It is represented by an asterisk (*).
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Universal Selector</title>
    <style>
        * {
            font-family: Arial;
        }
    </style>
</head>
<body>

    <h1>My Website</h1>
    <p>Welcome to my webpage.</p>
    <h2>About Us</h2>
    <p>We are learning CSS.</p>

</body>
</html>
```
**Output:**
![universal selector](/screenshots/css/uniselector.png)

### Difference Between ID and Class Selectors
|ID Selector	|Class Selector|
|-------|-------|
|Uses the # symbol in CSS.|	Uses the . symbol in CSS.|
|An ID should be unique on a page.|	A class can be used on multiple elements.|
|Used to identify a particular element.|	Used to style a group of elements.|
|Example: #title|	Example: .title|