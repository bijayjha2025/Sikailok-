# Forms and Form Elements

## 1. Introduction to HTML Forms

An HTML form is used to collect information or data from users.

Forms are commonly found on websites and are used for different purposes, such as:

- Login forms
- Registration forms
- Contact forms
- Search forms
- Feedback forms
- Online application forms

The `<form>` tag acts as a container for different input elements, such as text fields, password fields, radio buttons, checkboxes, and buttons.

## 2. Form Tag (`<form>`)

The `<form>` tag is used to create a form in HTML.

### Syntax

```html
<form>
    Form elements go here
</form>
```

### Simple Form Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Simple Form</title>
</head>
<body>

    <h2>Student Information Form</h2>

    <form>
        <label>Name:</label>
        <input type="text" name="name">

        <br><br>

        <label>Age:</label>
        <input type="text" name="age">

        <br><br>

        <input type="submit" value="Submit">
    </form>

</body>
</html>
```

**Explanation:**

- The `<form>` tag creates the form.
- The `<label>` tag provides a description for each input field.
- The `<input>` tag creates fields where users can enter information.
- The submit button is used to submit the form.

## 3. Common HTML Form Elements

HTML provides different elements to collect different types of information from users.

The most commonly used form elements are:

1. Text Field
2. Password Field
3. Text Area
4. Radio Button
5. Checkbox
6. Select Box
7. Submit Button
8. Reset Button

## 4. Text Field

A text field allows users to enter text in a single-line input field.

It is commonly used to collect information such as:
- Name
- Username
- Address
- City
- Email address

### Syntax

```html
<input type="text" name="username">
```

### Important Attributes

- `type`: Specifies the type of input field.
- `name`: Specifies the name of the field.
- `size`: Specifies the visible width of the text field in characters. Its default value is usually 20.

### Example

```html
<input type="text" name="username" size="30">
```

Here, a text field with a visible width of approximately 30 characters is created.

## 5. Password Field

A password field allows users to enter passwords.

The characters entered into a password field are hidden or displayed as masking symbols instead of normal text.

It is commonly used in login and registration forms.

### Syntax

```html
<input type="password" name="password">
```

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Login Form</title>
</head>
<body>

    <h2>Login Form</h2>

    <form>
        <label for="username">Username:</label>
        <input type="text" id="username" name="username">

        <br><br>

        <label for="password">Password:</label>
        <input type="password" id="password" name="password">

    </form>

</body>
</html>
```

**Explanation:**

- `type="text"` creates a text field.
- `type="password"` creates a password field.
- The `<label>` tag provides a description for each input field.
- The `for` attribute of a label is connected to the `id` of its input field.

## 6. Text Area

A text area is used when users need to enter multiple lines of text.

It is suitable for longer messages and descriptions, such as:
- Feedback
- Comments
- Suggestions
- Address details
- Contact messages

Unlike a text field, a text area allows users to enter multiple lines of text.

### Syntax

```html
<textarea rows="5" cols="30" name="message">
Write your message here...
</textarea>
```

### Important Attributes

| Attribute | Use |
|---|---|
| `rows` | Specifies the visible number of text lines. |
| `cols` | Specifies the approximate visible width of the text area in characters. |
| `name` | Specifies the name of the field. |

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Text Area Example</title>
</head>
<body>

    <h2>Feedback Form</h2>

    <form>
        <label for="message">Your Message:</label>
        <br>

        <textarea id="message" name="message"
                  rows="5" cols="30"
                  placeholder="Write your message here..."></textarea>

    </form>

</body>
</html>
```

## 7. Radio Button

A radio button allows users to select **only one option from a group**.

It is useful when users must choose one answer from several available options.

For example:
- Gender options in a simple school exercise.
- Yes or No questions.
- Selecting one class or grade.

### Syntax

```html
<input type="radio" name="gender" value="male">
```

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Radio Button Example</title>
</head>
<body>

    <h2>Select Your Gender</h2>

    <form>

        <input type="radio" id="male" name="gender" value="Male">
        <label for="male">Male</label>

        <br>

        <input type="radio" id="female" name="gender" value="Female">
        <label for="female">Female</label>

        <br>

        <input type="radio" id="other" name="gender" value="Other">
        <label for="other">Other</label>

    </form>

</body>
</html>
```

**Explanation:**

- `type="radio"` creates a radio button.
- The `name` attribute groups the radio buttons together.
- All three buttons have the same `name="gender"`.
- Therefore, users can select only one option from this group.

**Important:** Radio buttons that belong to the same group must have the same `name` attribute.

## 8. Checkbox

A checkbox allows users to select one or more options from a group.

Unlike radio buttons, multiple checkboxes can be selected at the same time.

It is commonly used for:
- Selecting hobbies.
- Choosing favourite subjects.
- Selecting interests.
- Choosing available services.

### Syntax

```html
<input type="checkbox" name="hobby" value="Reading">
```

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Checkbox Example</title>
</head>
<body>

    <h2>Select Your Hobbies</h2>

    <form>

        <input type="checkbox" id="reading" name="hobby" value="Reading">
        <label for="reading">Reading</label>

        <br>

        <input type="checkbox" id="playing" name="hobby" value="Playing">
        <label for="playing">Playing</label>

        <br>

        <input type="checkbox" id="singing" name="hobby" value="Singing">
        <label for="singing">Singing</label>

        <br>

        <input type="checkbox" id="dancing" name="hobby" value="Dancing">
        <label for="dancing">Dancing</label>

    </form>

</body>
</html>
```

**Explanation:**

- `type="checkbox"` creates a checkbox.
- Users can select one or multiple options.
- Each checkbox has its own value.
- A checked checkbox is selected, while an unchecked checkbox is not selected.

## 9. Select Box

A select box is used to create a dropdown menu from which users can select an option.

It is useful when there are several options, but we want to display them in a compact form.

For example:
- Selecting a country.
- Selecting a city.
- Selecting a class.
- Selecting a subject.

The `<select>` tag creates the dropdown menu, while the `<option>` tag defines the available choices.

### Syntax

```html
<select name="country">
    <option value="nepal">Nepal</option>
    <option value="india">India</option>
    <option value="china">China</option>
</select>
```

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Select Box Example</title>
</head>
<body>

    <h2>Select Your Country</h2>

    <form>

        <label for="country">Country:</label>

        <select id="country" name="country">
            <option value="nepal">Nepal</option>
            <option value="india">India</option>
            <option value="china">China</option>
            <option value="japan">Japan</option>
        </select>

    </form>

</body>
</html>
```

**Explanation:**

- `<select>` creates the dropdown menu.
- `<option>` creates an individual choice.
- The `value` attribute specifies the value associated with each option.

## 10. Buttons in HTML Forms

Buttons are used to perform different actions in a form.

Two common types of form buttons are:

1. Submit Button
2. Reset Button

### A. Submit Button

A submit button is used to submit the form data.

When a user clicks the submit button, the browser attempts to send the form data to the location specified by the form's `action` attribute.

### Syntax

```html
<input type="submit" value="Submit">
```

Here, the `value` attribute specifies the text displayed on the button.

### B. Reset Button

A reset button is used to restore the form fields to their initial values.

It can clear information entered by users and return the fields to their original state.

### Syntax

```html
<input type="reset" value="Reset">
```

### Example: Submit and Reset Buttons

```html
<!DOCTYPE html>
<html>
<head>
    <title>Submit and Reset Buttons</title>
</head>
<body>

    <h2>Student Form</h2>

    <form>

        <label for="name">Name:</label>
        <input type="text" id="name" name="name">

        <br><br>

        <label for="class">Class:</label>
        <input type="text" id="class" name="class">

        <br><br>

        <input type="submit" value="Submit">
        <input type="reset" value="Reset">

    </form>

</body>
</html>
```

**Explanation:**

- The Submit button attempts to submit the entered information.
- The Reset button restores the fields to their initial values.

**Important:** A working form that sends information to a server needs a suitable destination and server-side handling. HTML alone does not store or process submitted information.

## 11. Difference Between Radio Buttons and Checkboxes

| Radio Button | Checkbox |
|---|---|
| Allows users to select one option from a group. | Allows users to select multiple options. |
| Used when only one choice is allowed. | Used when more than one choice is allowed. |
| Radio buttons in a group share the same name. | Multiple checkboxes can have the same name when they represent related choices. |
| Example: Selecting one answer in a multiple-choice question. | Example: Selecting several hobbies. |

## 12. Complete Example: Student Registration Form

The following example combines different HTML form elements to create a simple student registration form.

```html
<!DOCTYPE html>
<html>
<head>
    <title>Student Registration Form</title>
</head>
<body>

    <h2>Student Registration Form</h2>

    <form>

        <label for="name">Full Name:</label>
        <input type="text" id="name" name="name">

        <br><br>

        <label for="password">Password:</label>
        <input type="password" id="password" name="password">

        <br><br>

        <label for="address">Address:</label>
        <br>

        <textarea id="address" name="address"
                  rows="4" cols="30"></textarea>

        <br><br>

        <label>Gender:</label>
        <br>

        <input type="radio" id="male" name="gender" value="Male">
        <label for="male">Male</label>

        <input type="radio" id="female" name="gender" value="Female">
        <label for="female">Female</label>

        <br><br>

        <label>Hobbies:</label>
        <br>

        <input type="checkbox" id="reading" name="hobby" value="Reading">
        <label for="reading">Reading</label>

        <input type="checkbox" id="sports" name="hobby" value="Sports">
        <label for="sports">Sports</label>

        <input type="checkbox" id="music" name="hobby" value="Music">
        <label for="music">Music</label>

        <br><br>

        <label for="class">Select Class:</label>

        <select id="class" name="class">
            <option value="7">Class 7</option>
            <option value="8">Class 8</option>
            <option value="9">Class 9</option>
        </select>

        <br><br>

        <input type="submit" value="Register">
        <input type="reset" value="Clear">

    </form>

</body>
</html>
```

---