# Introduction to HTML
### What is HTML?
HTML stands for HyperText Markup Language. It is used to create and structure web pages.
HTML describes the structure of a webpage using different elements such as headings, paragraphs, images, links, tables, and lists.

**Some uses of HTML:**
1. To create web pages.
2. To add headings and paragraphs.
3. To insert images and videos.
4. To create links between web pages.
5. To create tables and lists.
6. To organize and structure webpage content.

> Note: HTML is a markup language, not a programming language.

### Some important terms
| Terminologies | Description |
|---|---|
|HyperText|HyperText means text that contains links to other pages or resources. We can click these links to move from one webpage to another.|
|Markup Language|A markup language uses special tags to define and organize the content of a document.|
|Webpage|A webpage is a single document or page that can be viewed using a web browser.|
|Website|A website is a collection of related web pages available under a common domain name.|
|Web Browser|A web browser is a software application used to access and view websites. Examples: Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Opera|
|Web Server|A web server is a computer or software that stores and delivers website content to users through the internet.|

### Features of HTML
1. Easy to Learn: HTML has simple tags and syntax, making it easy for beginners.
2. Free to Use: HTML is an open standard and does not require a paid license.
3. Supports Multimedia: We can add images, audio and videos to web pages.
4. Hyperlinks: HTML allows us to connect one webpage to another using links.
5. Browser Support: HTML is supported by all modern web browsers.
6. Works with Other Technologies: HTML can be used with CSS and JavaScript to create attractive and interactive websites.


### Basic Structure of an HTML Document
Every basic HTML document follows a particular structure.

**Example:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello, Everyone!</h1>
    <p>This is my first web page.</p>
</body>
</html>
```

**Output:**
```text
Hello, Everyone!

This is my first web page.
```

### Important Parts of an HTML Document
| Parts | Description |
|---|---|
|`<!DOCTYPE html>`|It tells the browser that the document uses HTML5 and is written at the beginning of the document.|
|`<html>`|It is the root element of an HTML document which contains all other HTML elements.|
|`<head>`|It contains information about the webpage, including page title, character encoding and others.|
|`<meta charset="UTF-8">`|It specifies the character encoding of the webpage. UTF-8 supports many languages and special characters.|
|`<title>`|It defines the title of the webpage, which is displayed on the browser tab.|
|`<body>`|It contains all the visible content of a webpage. Headings, paragraphs, images, links, lists and other visible elements are written inside this tag.|

### HTML Tags and Elements
#### 1. HTML Tags
An HTML tag is a special keyword enclosed within angle brackets (`< >`), which tells the browser how to organize or display content.
Examples:
```html
<h1>
<p>
<body>
<title>
```

#### 2. HTML Elements
An HTML element generally consists of an opening tag, content and a closing tag.
```html
<p>This is a paragraph.</p>
```
Here:
- `<p>` is the opening tag.
- `This is a paragraph.` is the content.
- `</p>` is the closing tag.
Together, they form an HTML element.

### Types of HTML Tags
HTML Tags can be divided into two basic types based on whether they need a closing tag.

### 1. Paired or Container Tag
Paired tags have both opening and closing tags.
```html
<h1>Welcome</h1>
<p>Hello Students</p>
<title>My Website</title>
```

### 2. Empty or Unpaired Tag
Empty or unpaired tag do not require closing tags. It is used to perform specific actions, functions, or tasks on the webpage. An empty tag	is also	called a self-closing tag or stand-alone tag.	
Examples:
```html
<br>
<hr>
<img src="flower.jpg" alt="Flower">
```

> **Note:** Empty tags' elements are also commonly called void elements.

---

## HTML Attributes
In HTML, attributes are special words, which provides additional information about HTML elements. They are written inside the opening tag to control or modify the behavior of the tags.

Syntax:
```html
<tagname attribute="value">Content</tagname>
```
Here:
- `tagname` represents the HTML tag.
- `attribute` provides additional information.
- `value` specifies the value of the attribute.

Example:
```html
<h1 style="color: blue;">Welcome to HTML</h1>
```
Here:
- `style` is the attribute.
- `color: blue` is its value.
- It changes the heading text color to blue.

### Some Common HTML Attributes
| Attribute | Description |
|---|---|
| `id` | This gives a unique identity to an element. |
| `class` | It groups elements for styling. |
| `style` | This attribute adds CSS styling to an element. |
| `title` | It provides additional information about an element. |
| `href` | It specifies the destination of a link. |
| `src` | It specifies the location of an image or other resource. |
| `alt` | It is used to provide alternative text for an image. |

Example:
```html
<a href="https://www.google.com">Visit Google</a>
```
Here, `href` is an attribute that specifies the destination of the link.

> Note: Some attributes are used only with particular HTML elements.

---

## HTML Comments
Comments are used to write notes or explanations inside HTML code. They are not displayed on the webpage.

Syntax:
```html
<!-- Write your comment here -->
```

Example
```html
<!DOCTYPE html>
<html>
<head>
    <title>HTML Comments</title>
</head>
<body>

    <!-- This is a heading -->
    <h1>Welcome to HTML</h1>

    <!-- This is a paragraph -->
    <p>HTML is used to create web pages.</p>

</body>
</html>
```

### HTML is Not Case-Sensitive
HTML tag names are not case-sensitive. This means uppercase and lowercase tag names are treated the same way by browsers.

For example:
```html
<P>Hello Students</P>
```
and
```html
<p>Hello Students</p>
```

Both produce the same output.

> **Note:** It is recommended to write HTML tags and attributes in lowercase to maintain consistency and readability.

---

### HTML File Extension
HTML files are saved with the `.html` or `.htm` extension.
Examples:
- `index.html`
- `homepage.html`
- `about.htm`

> The `.html` extension is commonly used.
---

## How to Create and Run an HTML File
We can create HTML documents using a simple text editor and view them in a web browser.

Steps:
1. Open Notepad or any code editor.
2. Write the HTML code.
3. Click on File and select Save As.
4. Give the file a name, such as `index.html`.
5. Make sure the file is saved with the `.html` extension.
6. Locate the saved file on your computer.
7. Double-click the file to open it in a web browser.
8. The browser will display the webpage.

### Some popular code editors:
- Notepad
- Visual Studio Code
- Sublime Text
- Notepad++