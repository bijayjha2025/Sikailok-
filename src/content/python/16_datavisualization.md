# Data Visualization and Matplotlib
Data Visualization is the process of representing data in graphical form, such as charts and graphs. It makes data easier to understand, compare, and analyze.

Python provides different libraries for data visualization, such as:

- **Matplotlib:** Used to create different types of graphs and charts.
- **Plotly:** Used to create interactive charts and graphs.
- **GGPlot:** Used to create attractive data visualizations.
- **Plotnine:** Used to create attractive data visualizations using a grammar of graphics.

### Using Matplotlib
Matplotlib is a popular Python library used to create graphs and charts.
First, install Matplotlib using the following command:
```bash
pip install matplotlib
```

Import the library:
```python
import matplotlib.pyplot as plt
```

## 1. Line Chart
A **Line Chart** is a graph used to represent data points connected by straight lines. It is commonly used to show changes or trends over time.

**Example:**
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [20, 35, 30, 50]

plt.plot(months, sales)
plt.title("Monthly Sales")
plt.xlabel("Months")
plt.ylabel("Sales")
plt.show()
```
**Output:**
![sales](/screenshots/python/sales.png)

Explanation:
- plot() creates a line chart.
- title() adds a title to the chart.
- xlabel() adds a label to the X-axis.
- ylabel() adds a label to the Y-axis.
- show() displays the chart.

## 2. Pie Chart
A **Pie Chart** is a circular graph divided into different parts. Each part represents a proportion or percentage of the total data.

**Example:**
```python
import matplotlib.pyplot as plt

subjects = ["Math", "Science", "English"]
marks = [40, 35, 25]

plt.pie(marks, labels=subjects, autopct="%1.1f%%")
plt.title("Subject-wise Marks")
plt.show()
```

**Output:**
![pie](/screenshots/python/pie.png)

Explanation:
- pie() creates a pie chart.
- labels displays the names of the categories.
- autopct="%1.1f%%" displays the percentage of each category up to one decimal place.

## 3. Bar Graph
A **Bar Graph** is used to compare different categories of data using rectangular bars. The length or height of each bar represents its value.

**Example:**
```python
import matplotlib.pyplot as plt

students = ["Ram", "Sita", "Hari"]
marks = [80, 90, 75]

plt.bar(students, marks)
plt.title("Students' Marks")
plt.xlabel("Students")
plt.ylabel("Marks")
plt.show()
```

**Output:**
![bar](/screenshots/python/bar.png)

Explanation:
- bar() creates a bar graph.
- The names of students are displayed on the X-axis.
- Their marks are displayed on the Y-axis.

## 4. Scatter Plot
Dots are used to represent relationships between variables in scatter plots to observe relationships between variables. To draw a scatter plot, the matplotlib library provides the scatter() method.
**Example:**
```python
import matplotlib.pyplot as plt

students = ["Ram", "Sita", "Hari"]
marks = [80, 90, 75]

plt.scatter(students, marks)
plt.title("Scatter Plot")
plt.xlabel("Students")
plt.ylabel("Marks")
plt.show()
```

**Output:**
![scatter](/screenshots/python/plot.png)

### Important Functions of Matplotlib

| Function | Purpose |
|---|---|
| `plot()` | Creates a line chart. |
| `pie()` | Creates a pie chart. |
| `bar()` | Creates a bar graph. |
| `title()` | Adds a title to the graph. |
| `xlabel()` | Adds a label to the X-axis. |
| `ylabel()` | Adds a label to the Y-axis. |
| `show()` | Displays the graph. |

### Advantages of Data Visualization
- Makes data easier to understand.
- Helps compare different values.
- Shows patterns and trends clearly.
- Makes information more attractive and meaningful.