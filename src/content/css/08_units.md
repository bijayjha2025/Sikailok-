# CSS Measurement Units
CSS measurement units are used to set the size and spacing of different elements on a webpage.
For example, we use measurement units to:
- Set the width and height of an element.
- Change the size of text.
- Add space between elements.
- Set padding and margin.
CSS provides different measurement units. Some are fixed, while others change according to the size of another element or the screen.

Pixels (px)
Pixel (px) is one of the most commonly used CSS measurement units. It is used to set a fixed size for text, images, borders and other elements.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Pixels in CSS</title>
    <style>
        h1 {
            font-size: 30px;
        }

        p {
            font-size: 18px;
        }

        div {
            width: 250px;
            height: 100px;
            background-color: lightblue;
        }
    </style>
</head>
<body>

    <h1>Welcome to CSS</h1>
    <p>We are learning measurement units.</p>

    <div>This is a box.</div>

</body>
</html>
```

**Output:**
![pixel](/screenshots/css/pixel.png)

Output:
- The heading will have a font size of 30 pixels.
- The paragraph will have a font size of 18 pixels.
- The box will have a width of 250 pixels and a height of 100 pixels.

Remember: Pixel is a fixed CSS measurement unit.

3. Percentage (%)
Percentage (%) is a relative measurement unit. It sets the size of an element according to the size of its parent element.
For example, if an element has a width of 50%, it will take half of its parent's width.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Percentage in CSS</title>
    <style>
        div {
            width: 400px;
            height: 200px;
            background-color: lightblue;
        }

        p {
            width: 50%;
            background-color: lightgreen;
        }
    </style>
</head>
<body>

    <div>
        <p>This paragraph takes 50% width.</p>
    </div>

</body>
</html>
```
**Output:**
![percent](/screenshots/css/percent.png)

EM (em)The em unit is a relative measurement unit. It is commonly used to set font sizes according to the font size of the parent element.

For example, if the parent element has a font size of 20px, then 2em will be equal to 40px.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>EM in CSS</title>
    <style>
        div {
            font-size: 20px;
        }

        p {
            font-size: 1.5em;
        }
    </style>
</head>
<body>

    <div>
        <p>This text uses the em unit.</p>
    </div>

</body>
</html>
```

5. REM (rem)
The rem unit is another relative measurement unit. It is based on the font size of the root HTML element, usually the default font size of the browser.

For example, if the root font size is 16px:
- 1rem = 16px
- 2rem = 32px
- 1.5rem = 24px
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>REM in CSS</title>
    <style>
        h1 {
            font-size: 2rem;
        }

        p {
            font-size: 1rem;
        }
    </style>
</head>
<body>

    <h1>Learning CSS Units</h1>
    <p>This paragraph uses the rem unit.</p>

</body>
</html>
```

Output:
If the root font size is 16px:
- The heading will have a font size of 32px.
- The paragraph will have a font size of 16px.
Remember: Unlike em, the rem unit is based on the root font size, not the parent element's font size.

6. Viewport Width (vw)
The vw unit stands for Viewport Width.
It is used to set a size according to the width of the browser window.
- 1vw means 1% of the viewport width.
- 50vw means 50% of the viewport width.
- 100vw means 100% of the viewport width.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>VW in CSS</title>
    <style>
        div {
            width: 50vw;
            height: 100px;
            background-color: lightblue;
        }
    </style>
</head>
<body>

    <div>This is a box.</div>

</body>
</html>
```

7. Viewport Height (vh)
The vh unit stands for Viewport Height.
It is used to set a size according to the height of the browser window.
- 1vh means 1% of the viewport height.
- 50vh means 50% of the viewport height.
- 100vh means 100% of the viewport height.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>VH in CSS</title>
    <style>
        div {
            height: 50vh;
            background-color: lightgreen;
        }
    </style>
</head>
<body>

    <div>This box takes half the screen height.</div>

</body>
</html>
```