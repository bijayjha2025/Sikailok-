# Images to HTML

## 1. Introduction to Images in HTML

Images make webpages more attractive, informative, and interesting. We can add still pictures as well as animated pictures to a webpage using HTML.

Some common image formats are:

| Image Format | Description |
|---|---|
| `.jpg` or `.jpeg` | Commonly used for photographs and colourful images. |
| `.png` | Supports transparent backgrounds and is commonly used for logos and graphics. |
| `.gif` | Supports simple animations as well as still images. |
| `.webp` | A modern image format that provides good image quality with smaller file sizes. |
| `.svg` | Commonly used for logos, icons, and graphics that can be resized without losing quality. |

## 2. Image Tag (`<img>`)

The `<img>` tag is used to insert an image into a webpage.

It is an empty (void) tag, which means it does not require a closing tag.

### Syntax

```html
<img src="path-of-image">
```

**Here:**

- `<img>`: Defines an image element.
- `src`: Stands for source. It specifies the path or location of the image.
- `path-of-image`: The name or location of the image file.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Adding Images</title>
</head>
<body>

    <h2>My Favourite Picture</h2>

    <img src="flower.jpg">

</body>
</html>
```

**Explanation:**

Here, `flower.jpg` is the image file that we want to display on the webpage. The browser looks for this image at the specified location.

**Important:** The image file must be available at the specified path. Otherwise, the browser will not be able to display it.

## 3. Important Attributes of the Image Tag

The `<img>` tag supports different attributes to control the appearance and information of an image.

| Attribute | Use |
|---|---|
| `src` | Specifies the location or path of the image. |
| `width` | Sets the width of the image. |
| `height` | Sets the height of the image. |
| `alt` | Provides alternative text if the image cannot be displayed. |
| `align` | Historically used to control the alignment of an image. |
| `border` | Historically used to set a border around an image. |
| `hspace` | Historically used to add horizontal space around an image. |
| `vspace` | Historically used to add vertical space around an image. |

**Note:** The attributes `align`, `border`, `hspace`, and `vspace` are outdated in modern HTML. CSS is used for these purposes today.

## 4. SRC Attribute

The `src` attribute specifies the location or path of the image that we want to display.

### Example

```html
<img src="flower.jpg">
```

Here, the browser searches for an image named `flower.jpg` in the same folder as the HTML file.

## 5. WIDTH and HEIGHT Attributes

The `width` and `height` attributes are used to set the dimensions of an image.

- `width`: Sets the width of the image.
- `height`: Sets the height of the image.

### Example

```html
<img src="flower.jpg" width="300" height="200">
```

Here:
- The width of the image is set to 300 pixels.
- The height of the image is set to 200 pixels.

**Important:** Changing the width and height without maintaining the original proportions may stretch or distort the image.

## 6. ALT Attribute

The `alt` attribute provides alternative text for an image.

If an image cannot be displayed, the browser may show the alternative text instead.

It also helps people who use screen readers understand the content of an image.

### Example

```html
<img src="flower.jpg" alt="A beautiful flower">
```

**Explanation:**

If the browser cannot find or display `flower.jpg`, the alternative text "A beautiful flower" can provide information about the missing image.

**Important:** Always write meaningful alternative text for images that provide useful information.

## 7. ALIGN Attribute

The `align` attribute was historically used to control the alignment of an image in relation to nearby text.

Common values included:

| Value | Use |
|---|---|
| `left` | Places the image towards the left. |
| `right` | Places the image towards the right. |
| `top` | Aligns the image with the top of nearby text. |
| `middle` | Aligns the image with the middle of nearby text. |
| `bottom` | Aligns the image with the bottom of nearby text. |

### Example

```html
<img src="flower.jpg" align="right">
```

**Note:** The `align` attribute is outdated. Modern webpages use CSS properties such as `float`, `vertical-align`, and `text-align` to control image positioning.

## 8. BORDER Attribute

The `border` attribute was historically used to set a border around an image.

### Example

```html
<img src="flower.jpg" border="3">
```

Here, a border of 3 pixels is specified.

**Modern alternative using CSS:**

```html
<img src="flower.jpg" style="border: 3px solid black;">
```

## 9. HSPACE and VSPACE Attributes

These attributes were historically used to add space around an image.

### HSPACE

The `hspace` attribute adds horizontal space on the left and right sides of an image.

### VSPACE

The `vspace` attribute adds vertical space above and below an image.

### Example

```html
<img src="flower.jpg" hspace="20" vspace="10">
```

Here:
- `hspace="20"` adds horizontal space.
- `vspace="10"` adds vertical space.

**Modern alternative using CSS:**

```html
<img src="flower.jpg" style="margin: 10px 20px;">
```

## 10. Understanding Image Paths

An image path tells the browser where an image file is stored.

There are different ways to specify an image path.

### A. Image in the Same Folder

If the image and HTML file are stored in the same folder, we can simply write the image filename.

```html
<img src="flower.jpg">
```

### B. Image in Another Folder

If the image is stored inside another folder, we must specify the folder name followed by the image filename.

For example, if the image is inside a folder named `images`:

```html
<img src="images/flower.jpg">
```

### C. Image from an External Website

We can also display an image from another website by using its image URL.

```html
<img src="https://example.com/flower.jpg" alt="A flower">
```

**Note:** The image must be publicly accessible, and the website must allow it to be displayed on other webpages.

## 11. Complete Example of Adding Images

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

**Explanation:**

- The first image is stored in the same folder as the HTML file.
- The second image is stored inside a folder named `images`.
- The `alt` attribute provides alternative text.
- The `width` and `height` attributes control the image dimensions.

## 12. Modern Way of Adding and Styling Images Using CSS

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

**Explanation:**

- `width: 300px;` sets the image width.
- `height: auto;` maintains the original image proportions.
- `border: 3px solid black;` adds a black border.
- `margin: 10px;` adds space around the image.

---