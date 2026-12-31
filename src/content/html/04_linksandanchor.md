# Links and Anchor Tag
## Introduction to Hyperlinks
A hyperlink is a connection that allows users to move from one webpage or location to another by clicking on text, an image, or another clickable element.

The anchor tag (`<a>`) is used to create hyperlinks in HTML.

> A hyperlink can take us to another webpage or another section of the same webpage or a file, image, or document, or an email address, or a telephone number.

### Features of Hyperlinks
By default, hyperlinks have the following features in most web browsers:
- Unvisited links usually appear blue and underlined.
- Visited links usually appear purple and underlined.
- When the mouse pointer moves over a link, it usually changes into a pointing hand.
- Clicking a link takes the user to the specified destination.
> These default appearances can be changed using CSS.

## Anchor Tag (`<a>`)
The anchor tag is used to create hyperlinks on a webpage.
### Syntax
```html
<a href="URL or path">Text displayed on the webpage</a>
```

Here:
- `<a>`: It defines the anchor tag.
- `href`: It is an attribute that specifies the destination address of the link.
- `URL or path`: It specifies the webpage, file, or location where the link should go.
- `Text displayed on the webpage`: It is the clickable text shown to users.
- `</a>`: It closes the anchor tag.

### Example
```html
<a href="https://www.google.com">Visit Google</a>
```

When we click on "Visit Google", the browser opens the Google website.

## Target Attribute
The `target` attribute specifies where the linked webpage or document will open.
### Common Values of the Target Attribute
| Value | Use |
|---|---|
| `_blank` | This opens the link in a new tab or window. |
| `_self` | This value opens the link in the same tab or window. |
| `_parent` | This opens the link in the parent browsing context. |
| `_top` | This opens the link in the full browser window, removing any frames. |

> Note: `_self` is the default value if the `target` attribute is not specified.

### Example
```html
<a href="https://www.google.com" target="_blank">
    Visit Google
</a>
```

**Output:**
![google](/screenshots/html/google.png)

Explanation:
Here, `target="_blank"` means that the Google webpage will open in a new tab or window.

## Types of Hyperlinks

### a. External Links
An external link connects our webpage to another webpage or website. For example, we can create a link to Google, YouTube, or Wikipedia.

Example:
```html
<!DOCTYPE html>
<html>
<head>
    <title>External Links</title>
</head>
<body>
    <h2>Useful Websites</h2>

    <a href="https://www.google.com">Google</a>
    <br>

    <a href="https://www.youtube.com">YouTube</a>
    <br>

    <a href="https://www.wikipedia.org">Wikipedia</a>

</body>
</html>
```
**Output:**
![external](/screenshots/html/external.png)

Clicking any of these links opens the corresponding website.

### b. Internal Links (Intra-page Links)
An internal link connects one section of a webpage to another section of the same webpage. It is also called an intra-page link or bookmark.

For example, a long webpage may contain different sections such as Introduction, Features, Advantages, and Conclusion. We can create links that take users directly to any of these sections.

To create an internal link, we use:
1. The `id` attribute to identify the destination section.
2. The `href` attribute with a `#` symbol to link to that section.

### Syntax
Step 1: Create a destination using an ID.
```html
<h2 id="top">Introduction</h2>
```

Step 2: Create a link to that destination.
```html
<a href="#top">Go to Introduction</a>
```
Here:
- `id="top"` identifies the destination section.
- `href="#top"` creates a link to that section.
- The `#` symbol tells the browser that the link points to an ID within the page.

### Complete Example
```html
<!DOCTYPE html>
<html>
<head>
    <title>Internal Links</title>
</head>
<body>

    <h1 id="top">HTML Tutorial</h1>

    <h3>Contents</h3>

    <a href="#section1">Introduction</a>
    <br>
    <a href="#section2">Features</a>
    <br>
    <a href="#section3">Advantages</a>

    <h2 id="section1">Introduction</h2>
    <p>
        HTML stands for HyperText Markup Language.
        It is used to create webpages.
    </p>

    <h2 id="section2">Features</h2>
    <p>
        HTML is easy to learn and is used to
        structure the content of webpages.
    </p>

    <h2 id="section3">Advantages</h2>
    <p>
        HTML is free, simple to learn, and supported
        by all major web browsers.
    </p>

    <br><br>

    <a href="#top">Go to Top</a>

</body>
</html>
```
**Output:**
![internal](/screenshots/html/internal.png)

**Explanation:**
- We created three sections with the IDs `section1`, `section2`, and `section3`.
- We created three links using those IDs.
- When a user clicks on a link, the browser moves to the corresponding section.
- The "Go to Top" link takes the user back to the heading with `id="top"`.

> **Important:** The ID used in `href="#..."` must match the ID of the destination element.

### Email Links
We can use the anchor tag to create a link that opens an email application. When a user clicks an email link, the browser usually opens the default email application or a configured email service with the recipient's address filled in.

The `mailto:` scheme is used to create an email link.

### Syntax
```html
<a href="mailto:emailaddress">Send Email</a>
```

### Example
```html
<a href="mailto:example@gmail.com">Send Email</a>
```

When we click on "Send Email", the default email application opens with `example@gmail.com` as the recipient.

### Telephone Links
We can also create a link that allows users to call a telephone number.

The `tel:` scheme is used to create a telephone link.

### Syntax
```html
<a href="tel:phonenumber">Call Us</a>
```

### Example
```html
<a href="tel:+9779812345678">Call Us</a>
```

When a user clicks on "Call Us", the browser or device may open a calling application with the specified number.

> **Note:** Telephone links are especially useful on mobile devices.

## Complete Example Using Different Types of Links
```html
<!DOCTYPE html>
<html>
<head>
    <title>Different Types of Links</title>
</head>
<body>

    <h1 id="top">My Webpage</h1>

    <h2>Useful Links</h2>

    <a href="https://www.google.com" target="_blank">
        Visit Google
    </a>

    <br><br>

    <a href="#about">Go to About Section</a>

    <br><br>

    <a href="mailto:example@gmail.com">
        Send Email
    </a>

    <br><br>

    <a href="tel:+9779812345678">
        Call Us
    </a>

    <br><br><br>

    <h2 id="about">About Us</h2>

    <p>
        Welcome to my webpage.
        This is an example of an internal link.
    </p>

    <a href="#top">Back to Top</a>

</body>
</html>
```

**Output:**
![complete](/screenshots/html/complete.png)