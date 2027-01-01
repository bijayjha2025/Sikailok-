# CSS Box Model
In CSS, every HTML element is treated as a rectangular box. Whether it is a heading, paragraph, image or section, CSS considers it as a box.

The CSS Box Model describes how much space an element takes on a webpage.
It consists of four main parts:
1. Content
2. Padding
3. Border
4. Margin

Content: Content is the actual information inside an HTML element. It can be text, images, videos or other elements.

For example, in the following code, the text inside the paragraph is its content.
```html
<!DOCTYPE html>
<html>
<head>
    <title>CSS Content</title>
    <style>
        p {
            width: 250px;
            height: 80px;
            background-color: lightblue;
        }
    </style>
</head>
<body>

    <p>This is the content of a box.</p>

</body>
</html>
```

**Output:**
![box content](/screenshots/css/contentbox.png)

Here:
- width sets the width of the content area.
- height sets the height of the content area.

Padding
Padding is the space between the content and its border. It creates space inside an element and prevents the content from touching the border. The padding property is used to add this space.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>CSS Padding</title>
    <style>
        p {
            background-color: lightgreen;
            border: 2px solid green;
            padding: 20px;
        }
    </style>
</head>
<body>

    <p>This paragraph has padding.</p>

</body>
</html>
```
**Output:**
![padding](/screenshots/css/padding.png)

Border: A border is the line that surrounds the content and padding of an element. We can change its width, style and color using CSS border properties.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>CSS Border</title>
    <style>
        p {
            border: 3px solid blue;
            padding: 10px;
        }
    </style>
</head>
<body>

    <p>This paragraph has a blue border.</p>

</body>
</html>
```
**Output:**
![border](/screenshots/css/border.png)

Margin: Margin is the space outside the border of an element. It is used to create distance between one element and another. The margin property is used to add this space.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>CSS Margin</title>
    <style>
        p {
            border: 2px solid red;
            margin: 30px;
        }
    </style>
</head>
<body>

    <p>First Paragraph</p>
    <p>Second Paragraph</p>

</body>
</html>
```

**Output:**
![margin](/screenshots/css/margin.png)

Difference Between Padding and Margin
|Padding|	Margin|
|-------|---------|
|Creates space inside the border.|	Creates space outside the border.|
|Separates content from the border.|	Separates one element from another.|
|Background color covers the padding area.|	Background color does not cover the margin area.|

Setting Padding and Margin on Different Sides
We can apply different amounts of padding and margin to each side of an element.
The four sides are:
- Top
- Right
- Bottom
- Left

CSS provides separate properties for each side.

|Property|	Purpose|
|---------|--------|
|padding-top|	Adds space at the top inside the border.|
|padding-right|	Adds space on the right inside the border.|
|padding-bottom|	Adds space at the bottom inside the border.|
|padding-left|	Adds space on the left inside the border.|
|margin-top|	Adds space above the element.|
|margin-right|	Adds space on the right side of the element.|
|margin-bottom|	Adds space below the element.|
|margin-left|	Adds space on the left side of the element.|

Example:
```CSS
div {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 10px;
    padding-left: 20px;

    margin-top: 15px;
    margin-bottom: 15px;
}
```
Here, different spaces are added to the top, right, bottom and left sides of the element.

Box Model Shorthand
Instead of writing separate values for each side, we can use a single property to set padding and margin.
For example:
```CSS
div {
    padding: 10px 20px 15px 25px;
    margin: 10px 20px 15px 25px;
}
```
The values are applied in the following order:
1. Top
2. Right
3. Bottom
4. Left
> Remember: The order is always clockwise, starting from the top.