# Images to HTML

Images make webpages more attractive, informative, and interesting. We can add still pictures as well as animated pictures to a webpage using HTML.

Some common image formats are:
| Image Format | Description |
|---|---|
| `.jpg` or `.jpeg` | Commonly used for photographs and colourful images. |
| `.png` | Supports transparent backgrounds and is commonly used for logos and graphics. |
| `.gif` | Supports simple animations as well as still images. |
| `.webp` | A modern image format that provides good image quality with smaller file sizes. |
| `.svg` | Commonly used for logos, icons, and graphics that can be resized without losing quality. |

## Image Tag (`<img>`)
The `<img>` tag is used to insert an image into a webpage. It is an empty (void) tag, which means it does not require a closing tag.

### Syntax
```html
<img src="path-of-image" alt="Description of the image">
```

Here:
- `<img>`: Defines an image element.
- `src`: Stands for source. It specifies the path or location of the image.
- `alt`: Provides alternative text describing the image.
- `path-of-image`: The name or location of the image file.

### Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Adding Images</title>
</head>
<body>

    <h2>My Favourite Picture</h2>

    <img src="flower.jpg" alt="A red flower">

</body>
</html>
```

Explanation:

Here, `flower.jpg` is the image file that we want to display on the webpage. The browser looks for this image at the specified location.

**Important:** The image file must be available at the specified path. Otherwise, the browser will not be able to display it.

## Attributes of the Image Tag
The `<img>` tag supports different attributes to control the source, dimensions, and accessibility of an image.
| Attribute | Use |
|---|---|
| `src` | Specifies the location or path of the image. |
| `alt` | Provides alternative text if the image cannot be displayed and for screen readers. |
| `width` | Sets the width of the image (helps prevent layout shifts while loading). |
| `height` | Sets the height of the image (helps prevent layout shifts while loading). |

> **Note:** Visual styling such as alignment, borders, and spacing around images is handled with CSS in modern HTML.

## SRC Attribute
The `src` attribute specifies the location or path of the image that we want to display.

### Example
```html
<img src="flower.jpg" alt="A flower">
```
Here, the browser searches for an image named `flower.jpg` in the same folder as the HTML file.

## WIDTH and HEIGHT Attributes
The `width` and `height` attributes are used to set the dimensions of an image.
- `width`: Sets the width of the image.
- `height`: Sets the height of the image.

### Example
```html
<img src="flower.jpg" alt="A flower" width="300" height="200">
```
Here:
- The width of the image is set to 300 pixels.
- The height of the image is set to 200 pixels.

> **Important:** Changing the width and height without maintaining the original proportions may stretch or distort the image. Use `height: auto;` in CSS to keep proportions automatically.

## ALT Attribute
The `alt` attribute provides alternative text for an image. If an image cannot be displayed, the browser shows the alternative text instead. It also helps people who use screen readers understand the content of an image.

### Example
```html
<img src="flower.jpg" alt="A beautiful flower">
```
Explanation:
If the browser cannot find or display `flower.jpg`, the alternative text "A beautiful flower" describes the missing image.

> **Important:** Always write meaningful alternative text for informative images. For purely decorative images, use an empty `alt=""` attribute so screen readers skip them.

## Aligning Images with CSS
Modern webpages use CSS properties such as `float`, `text-align`, `vertical-align`, and Flexbox (`display: flex`) to position images relative to text and other elements.

### Example
```html
<img src="flower.jpg" alt="A beautiful flower" style="float: right; margin-left: 16px;">
```

## Adding Borders with CSS
Use the CSS `border` property to add a border around an image.

### Example
```html
<img src="flower.jpg" alt="A beautiful flower" style="border: 3px solid black;">
```

## Adding Spacing with CSS
Use the CSS `margin` property to add space around an image.

### Example
```html
<img src="flower.jpg" alt="A beautiful flower" style="margin: 10px 20px;">
```
Here:
- `10px` adds vertical space above and below the image.
- `20px` adds horizontal space on the left and right sides of the image.

## Understanding Image Paths
An image path tells the browser where an image file is stored.
There are different ways to specify an image path.

### a. Image in the Same Folder
If the image and HTML file are stored in the same folder, we can simply write the image filename.
```html
<img src="flower.jpg" alt="A flower">
```

### b. Image in Another Folder
If the image is stored inside another folder, we must specify the folder name followed by the image filename.
For example, if the image is inside a folder named `images`:
```html
<img src="images/flower.jpg" alt="A flower">
```

### c. Image from an External Website
We can also display an image from another website by using its image URL.
```html
<img src="https://example.com/flower.jpg" alt="A flower">
```

> **Note:** The image must be publicly accessible, and the website must allow it to be displayed on other webpages.

## Complete Example of Adding Images
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Favourite Images</title>
</head>
<body>

    <h1>My Favourite Images</h1>

    <h2>Flower</h2>
    <img src="flower.jpg"
         alt="A beautiful flower"
         width="300"
         height="200">

    <h2>Nature</h2>
    <img src="images/nature.jpg"
         alt="A beautiful natural landscape"
         width="300"
         height="200">

</body>
</html>
```

Explanation:
- The first image is stored in the same folder as the HTML file.
- The second image is stored inside a folder named `images`.
- The `alt` attribute provides alternative text.
- The `width` and `height` attributes control the image dimensions.

## Modern Way of Adding and Styling Images Using CSS
Modern websites use CSS to control image size, borders, spacing, and other visual properties.

### Example
```html
<!DOCTYPE html>
<html>
<head>
    <title>Styled Image</title>

    <style>
        img {
            width: 300px;
            height: auto;
            border: 3px solid black;
            margin: 10px;
        }
    </style>
</head>
<body>

    <h2>Beautiful Flower</h2>

    <img src="flower.jpg" alt="A beautiful flower">

</body>
</html>
```

Explanation:
- `width: 300px;` sets the image width.
- `height: auto;` maintains the original image proportions.
- `border: 3px solid black;` adds a black border.
- `margin: 10px;` adds space around the image.