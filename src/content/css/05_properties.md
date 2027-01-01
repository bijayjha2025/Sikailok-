# CSS Text, Font and Color Properties
CSS provides different properties to change the appearance of text on a webpage. We can use these properties to change text color, size, alignment, font style and more. These properties help make webpage content more attractive, clear and easy to read.

### CSS Text Color
The color property is used to change the color of text. We can use color names such as red, blue, green, black and many others.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Color</title>
    <style>
        h1 {
            color: blue;
        }

        p {
            color: green;
        }
    </style>
</head>
<body>

    <h1>Welcome to CSS</h1>
    <p>CSS makes webpages beautiful.</p>

</body>
</html>
```
**Output:**
![text color](/screenshots/css/textcolor.png)

### CSS Text Alignment
The text-align property is used to decide the position of text inside an element. Some commonly used values are:
|Value|	Description|
|-----|------|
|left| Places text on the left side.|
|right|	Places text on the right side.|
|center| Places text in the center.|
|justify| Adjusts text to fit evenly between both sides.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Alignment</title>
    <style>
        h1 {
            text-align: center;
        }

        p {
            text-align: justify;
        }
    </style>
</head>
<body>

    <h1>My School</h1>
    <p>My school is a place where I learn new things
    and develop different skills.</p>

</body>
</html>
```
**Output:**
![text alignment](/screenshots/css/textalignment.png)

### CSS Text Decoration
The text-decoration property is used to add or remove decorative lines from text. Some commonly used values are:
|Value	| Description|
|-----|-----|
|underline|	Adds a line below the text.|
|overline| Adds a line above the text.|
|line-through| Adds a line through the text.|
|none| Removes text decoration.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Decoration</title>
    <style>
        h1 {
            text-decoration: underline;
        }

        p {
            text-decoration: line-through;
        }

        a {
            text-decoration: none;
        }
    </style>
</head>
<body>

    <h1>Learning CSS</h1>
    <p>This text has a line through it.</p>
    <a href="#">Visit Website</a>

</body>
</html>
```
**Output:**
![text decoration](/screenshots/css/textdecoration.png)

### CSS Font Size
The font-size property is used to change the size of text. We can use different values such as pixels (px) to set the font size.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Font Size</title>
    <style>
        h1 {
            font-size: 32px;
        }

        p {
            font-size: 18px;
        }
    </style>
</head>
<body>

    <h1>Welcome</h1>
    <p>This is a paragraph with a different text size.</p>

</body>
</html>
```
**Output:**
![font size](/screenshots/css/fontsize.png)

### CSS Font Family
The font-family property is used to change the design or appearance of letters. Different fonts give text a different look.
Some commonly used font families are:
- Arial
- Times New Roman
- Georgia
- Verdana
- Courier New

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Font Family</title>
    <style>
        h1 {
            font-family: Arial;
        }

        p {
            font-family: Georgia;
        }
    </style>
</head>
<body>

    <h1>My Website</h1>
    <p>This paragraph uses a different font.</p>

</body>
</html>
```

**Output:**
![font family](/screenshots/css/fontfamily.png)

### CSS Font Style
The font-style property is used to change the style of text. Some commonly used values are:
|Value|	Description|
|-----|-------|
|normal|	Displays text in its normal style.|
|italic|	Displays text in an italic style.|
|oblique|	Displays text in a slanted style.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Font Style</title>
    <style>
        h1 {
            font-style: italic;
        }

        p {
            font-style: normal;
        }
    </style>
</head>
<body>

    <h1>Welcome to My Page</h1>
    <p>This is normal text.</p>

</body>
</html>
```

**Output:**
![font style](/screenshots/css/fontstyle.png)

### CSS Font Weight
The font-weight property is used to control how thick or bold the text appears. Some commonly used values are:
|Value|	Description|
|-----|-------|
|normal|	Displays normal text.|
|bold|	Displays bold text.|
|lighter|	Displays lighter text when supported by the font.|
|100 to 900|	Sets different levels of text thickness.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Font Weight</title>
    <style>
        h1 {
            font-weight: bold;
        }

        p {
            font-weight: normal;
        }
    </style>
</head>
<body>

    <h1>CSS Learning</h1>
    <p>We are learning different CSS properties.</p>

</body>
</html>
```

**Output:**
![font weight](/screenshots/css/fontweight.png)