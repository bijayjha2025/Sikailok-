# CSS Syntax and Rules

CSS has a special set of rules that tells the browser how to style HTML elements. To write CSS correctly, we need to understand its basic structure.

A CSS rule tells the browser:
- Which HTML element should be styled.
- What changes should be made to that element.

### Basic CSS Syntax
```css
selector {
    property: value;
}
```

Let's understand each part:
|Part |	Meaning|
|------|---------|
|Selector|	It selects the HTML element we want to style.|
|Property|	It tells what we want to change.|
|Value|	It tells how we want to change it.|
|{ }|	Curly brackets contain the CSS instructions.|
|:|	It is used to separate a property from its value.|
|;|	It is used to mark the end of a CSS instruction.|

### Understanding a CSS Rule
HTML Code:
```html
<h1>Welcome to My Library</h1>
```

CSS Code:
```CSS
h1 {
    color: purple;
    font-size: 28px;
}
```
Explanation:
- h1 is the selector. It selects the heading.
- color is a property which changes the text colour.
- purple is the value which makes the text purple.
- font-size is another property. It changes the text size and 28px is its value.

The result is a purple heading with a text size of 28 pixels.

### CSS Properties
A property is something about an HTML element that we want to change or control.
Some commonly used CSS properties are:
|Property|	Purpose|
|------|-----|
|color	|Changes the text colour.|
|background-color|	Changes the background colour.|
|font-size|	Changes the size of text.|
|text-align	|Changes the alignment of text.|
|border |	Adds a border around an element.|
|margin|	Adds space outside an element.|
|padding|	Adds space inside an element.|
|width|	Sets the width of an element.|
|height|	Sets the height of an element.|

> We will learn about these properties in detail in the coming chapters.

### CSS Values
A value is the setting given to a CSS property.
For example:
```CSS
p {
    color: orange;
    font-size: 18px;
}
```
Here:
- orange is the value of the color property.
- 18px is the value of the font-size property.

> Different properties accept different values. For example, the color property can have values such as red, blue or green, while font-size can have values such as 16px or 20px.

#### CSS Declaration
A CSS declaration is a combination of a property and its value. For example:
```CSS
color: blue;
```
Here:
- color is the property.
- blue is the value.

Together, they form one CSS declaration.

A CSS rule can contain more than one declaration.
```CSS
h2 {
    color: brown;
    font-size: 24px;
    text-align: center;
}
```
In this example, there are three CSS declarations inside one CSS rule.

#### CSS Declaration Block
A declaration block is the part of a CSS rule written inside curly brackets { }. It contains one or more CSS declarations.
Example:
```CSS
h2 {
    color: brown;
    font-size: 24px;
}
```
In this example:
- h2 is the selector.
- { color: brown; font-size: 24px; } is the declaration block.

#### CSS Rule
A CSS rule is the complete instruction that tells the browser how to style a selected HTML element. It contains a selector and a declaration block.
For example:
```CSS
h3 {
    color: darkgreen;
    background-color: lightyellow;
}
```