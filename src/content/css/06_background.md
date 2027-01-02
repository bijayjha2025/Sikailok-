# CSS Background, Border and List Properties
CSS provides different properties to change the background, add borders and style lists on a webpage. These properties help us make webpage sections, boxes and lists look more attractive and organized.

### CSS Background Color
The background-color property is used to set the background color of an HTML element. We can use color names such as red, blue, yellow, green and many others.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Background Color</title>
    <style>
        body {
            background-color: lightblue;
        }

        h1 {
            background-color: yellow;
        }

        p {
            background-color: lightgreen;
        }
    </style>
</head>
<body>

    <h1>Welcome to My Website</h1>
    <p>We are learning CSS background properties.</p>

</body>
</html>
```
**Output:**
![background color](/screenshots/css/bgcolor.png)

### CSS Background Image
The background-image property is used to set an image as the background of an HTML element. We use the url() function to provide the location of the image.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Background Image</title>
    <style>
        body {
            background-image: url("nature.jpg");
        }
    </style>
</head>
<body>

    <h1>Beautiful Nature</h1>
    <p>Nature makes our world beautiful.</p>

</body>
</html>
```
> Remember: The image file must be available at the location provided in url().

#### CSS Background Repeat
By default, a small background image may repeat to cover the available area. The background-repeat property controls whether a background image should repeat or not. Some commonly used values are:
|Value|	Description|
|-----|------|
|repeat|	Repeats the image in both directions.|
|no-repeat|	Displays the image only once.|
|repeat-x|	Repeats the image horizontally.|
|repeat-y|	Repeats the image vertically.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Background Repeat</title>
    <style>
        body {
            background-image: url("flower.png");
            background-repeat: no-repeat;
        }
    </style>
</head>
<body>

    <h1>My Garden</h1>
    <p>Flowers make gardens beautiful.</p>

</body>
</html>
```

### CSS Border Properties
The border property is used to create a boundary around an HTML element. We can add borders to headings, paragraphs, images, tables and other elements.
A border mainly has three important parts:

#### a. Border Width
The border-width property is used to set the thickness of a border.

```CSS
Example:
p {
    border-width: 3px;
}
```
Here, the paragraph will have a border with a thickness of 3 pixels.

#### b. Border Style
The border-style property is used to decide how a border looks.
Some commonly used values are:
|Value	|Description|
|-------|----------|
|solid|	Creates a simple continuous line.|
|dashed|	Creates a border with small gaps.|
|dotted|	Creates a border made of dots.|
|double|	Creates two parallel lines.|
|none|	Removes the border.|

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Border Style</title>
    <style>
        h1 {
            border-style: solid;
        }

        p {
            border-style: dashed;
        }
    </style>
</head>
<body>

    <h1>My Heading</h1>
    <p>This paragraph has a dashed border.</p>

</body>
</html>
```
**Output:**
![border style](/screenshots/css/borderstyle.png)

#### c. Border Color
The border-color property is used to change the color of a border.

Example:
```CSS
h1 {
    border-style: solid;
    border-width: 2px;
    border-color: blue;
}
````
Here, the heading will have a blue border with a thickness of 2 pixels.

#### d. Border Shorthand Property
Instead of writing border width, style and color separately, we can use the border shorthand property.
Example:
```html
p {
    border: 2px solid red;
}
```

Here:
- 2px represents the border width.
- solid represents the border style.
- red represents the border color.
This creates a 2-pixel solid red border around the paragraph.

#### CSS Border Radius
The border-radius property is used to make the corners of an element rounded.
We can use it to make boxes, buttons and images look different.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Border Radius</title>
    <style>
        div {
            border: 2px solid green;
            border-radius: 15px;
            padding: 15px;
        }
    </style>
</head>
<body>

    <div>
        <h2>Welcome!</h2>
        <p>This is a box with rounded corners.</p>
    </div>

</body>
</html>
```
**Output:**
![border radius](/screenshots/css/borderradius.png)

Remember: A larger border-radius value creates more rounded corners.