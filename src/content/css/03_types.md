# Types of CSS

### a. Inline CSS
Inline CSS is a method of adding CSS directly inside an HTML element using the `style` attribute. It is used when we want to apply a style to only one particular HTML element.

#### Example
```html
<!DOCTYPE html>
<html>
<head>
    <title>Inline CSS Example</title>
</head>
<body>

    <h1 style="color: blue;">My Classroom</h1>

    <p style="font-size: 20px;">Welcome to our classroom.</p>

</body>
</html>
```
**Output:**
![inline css](/screenshots/css/inlinecss.png)

Explanation:
- The style attribute is written inside the HTML opening tag.
- color: blue; changes the heading colour to blue.
- font-size: 20px; increases the paragraph text size.

#### Advantages of Inline CSS
- It is easy to write and understand.
- It is useful for styling a single HTML element.
- It does not require a separate CSS file.

#### Disadvantages of Inline CSS
- It is difficult to manage when a website has many elements.
- The same style must be written repeatedly for different elements.
- It mixes HTML content with CSS styling.

### b. Internal CSS
Internal CSS is a method of writing CSS code inside the `<style>` tag of an HTML document. The `<style>` tag is written inside the <head> section of the HTML document. It is useful when we want to apply styles to different elements on a single web page.
Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Internal CSS Example</title>

    <style>
        h1 {
            color: darkgreen;
        }

        p {
            font-size: 18px;
            color: brown;
        }
    </style>

</head>
<body>

    <h1>My Favourite Subject</h1>

    <p>I enjoy learning Computer Science.</p>

    <p>It helps me understand technology.</p>

</body>
</html>
```
**Output:**
![internalcss](/screenshots/css/internalcss.png)

Explanation:
- CSS code is written inside the <style> tag.
- The <style> tag is placed inside the <head> section.
- All <h1> elements will have dark green text.
- All <p> elements will have brown text and a font size of 18 pixels.

#### Advantages of Internal CSS
- It can style multiple HTML elements on the same page.
- It does not require a separate CSS file.
- It keeps CSS code in one place within the HTML document.

#### Disadvantages of Internal CSS
- It is mainly useful for styling a single web page.
- The same CSS code may need to be written again for other pages.
- A large amount of CSS code can make the HTML document longer.

### c. External CSS
External CSS is a method of writing CSS code in a separate file. The CSS file is saved with the .css extension and connected to the HTML document using the `<link>` tag. It is useful when we want to apply the same design to multiple web pages.
Example:
We need to create two separate files:
1. index.html
2. style.css

##### File 1: index.html
```html
<!DOCTYPE html>
<html>
<head>
    <title>External CSS Example</title>

    <link rel="stylesheet" href="style.css">

</head>
<body>

    <h1>Welcome to My Website</h1>

    <p>This website uses External CSS.</p>

</body>
</html>
```

#### File 2: style.css
```CSS
h1 {
    color: purple;
    text-align: center;
}

p {
    color: darkblue;
    font-size: 18px;
}
```
**Output:**
![externalcss](/screenshots/css/externalcss.png)

Explanation:
- CSS code is written in a separate file named style.css.
- The .css extension identifies a CSS file.
- The <link> tag connects the CSS file to the HTML document.
- The href attribute specifies the name or location of the CSS file.
- The same CSS file can be connected to multiple HTML pages.

#### Advantages of External CSS
- It keeps HTML and CSS code separate.
- It makes websites easier to manage.
- One CSS file can be used for many web pages.
- Changes made in one CSS file can update the design of all connected pages.

#### Disadvantages of External CSS
- It requires creating and connecting a separate file.
- If the CSS file is not linked correctly, the styles may not appear.
- The browser needs to load the CSS file separately.

Difference Between Inline, Internal and External CSS
|Inline CSS	|Internal CSS|	External CSS|
|-------|------|------|
|Written inside an HTML element.	|Written inside the <style> tag.|	Written in a separate .css file.
|Uses the style attribute.|	Uses the <style> tag.	|Uses the <link> tag to connect the file.|
|Styles a particular element.|	Can style multiple elements on one page.|	Can style multiple pages.|
|Suitable for small, individual changes.|	Suitable for styling a single page.|	Suitable for styling an entire website.|

Which Type of CSS Should We Use?
Each type of CSS has its own purpose.
- Inline CSS: Use it when you want to style one particular element.
- Internal CSS: Use it when you want to style elements on a single HTML page.
- External CSS: Use it when you want to manage the design of multiple web pages.

> External CSS is commonly preferred for larger websites because it keeps the HTML and CSS code separate and makes styling easier to manage.