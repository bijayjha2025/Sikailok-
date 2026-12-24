# Types of Machine Learning
Machine Learning can be divided into three main types based on how computers learn from data. These three types are:
1. Supervised Learning
2. Unsupervised Learning
3. Reinforcement Learning

## Supervised Learning
Supervised Learning is a type of Machine Learning in which a computer learns using labelled data.

*Labelled data:* means information that already contains the correct answer or category.

In this type of learning, the computer is provided with examples along with their correct answers. It studies these examples and learns the relationship between the information and the answers. After training, the computer can use what it has learned to make predictions about new information.

### How Does Supervised Learning Work?
Supervised Learning generally follows these steps:
1. First, data is collected along with its correct answers or labels.
2. The computer examines the labelled examples and learns patterns that connect the information with the correct answers.
3. The trained model is tested using new data to check how accurately it can predict the correct answers.
4. Finally, the model uses what it has learned to predict answers for new information.

#### Example: Recognizing Cats and Dogs
Suppose we want to teach a computer to identify whether an animal is a cat or a dog.
- First, we collect many pictures of cats and dogs.
- Each picture is labelled as either "Cat" or "Dog".
- The computer studies these pictures and learns the differences between them.
- After training, we provide a new picture without a label.
- The computer examines the picture and predicts whether it is a cat or a dog.

This is an example of Supervised Learning because the computer learns using examples that already have correct labels.

### Main Tasks of Supervised Learning
Supervised Learning is mainly used for two types of tasks.

#### A. Classification
Classification is a task in which a Machine Learning model predicts which category or group a particular piece of information belongs to.

*Examples:*
- Identifying an email as spam or not spam.
- Recognizing whether an image contains a cat or a dog.
- Identifying whether a student has passed or failed.
- Identifying whether a transaction is normal or suspicious.
In simple words, classification is used when the answer belongs to a particular category.

#### B. Regression
Regression is a task in which a Machine Learning model predicts a numerical value based on available information.

*Examples:*
- Predicting the price of a house.
- Estimating tomorrow's temperature.
- Predicting the monthly sales of a business.
- Estimating the cost of a journey.

In simple words, regression is used when the answer is a number or quantity.

### Applications of Supervised Learning
- *Email Filtering:* Identifying spam and normal emails.
- *Healthcare:* Helping identify possible diseases using labelled medical information.
- *Weather Forecasting:* Predicting temperature and other weather conditions.
- *Banking:* Identifying suspicious financial transactions.
- *Education:* Predicting students' performance using previous academic information.

## Unsupervised Learning
Unsupervised Learning is a type of Machine Learning in which a computer learns from data that does not have predefined labels or correct answers.

Unlike Supervised Learning, the computer is not given the correct answer for each example. Instead, it examines the available information and tries to identify patterns, similarities, and relationships on its own.

It is commonly used to group similar information and discover hidden patterns in large datasets.

### How Does Unsupervised Learning Work?
Unsupervised Learning generally follows these steps:
1. First, a collection of data is gathered without predefined labels.
2. The collected information is provided to a Machine Learning algorithm.
3. The algorithm examines the data and identifies similarities, differences, and relationships.
4. Based on the identified patterns, the system can organize similar information into different groups.
5. Finally, people can examine these groups to understand the patterns found in the data.

#### Example: Grouping Customers
Suppose an online shopping company has information about thousands of customers but does not know their shopping groups.
- The company provides customer shopping information to a Machine Learning system.
- The system examines customers' buying habits and interests.
- It identifies customers with similar shopping patterns.
- It groups customers with similar interests together.

For example:
- Group A: Customers who frequently purchase electronic devices.
- Group B: Customers who frequently purchase clothes.
- Group C: Customers who frequently purchase books.

The computer creates these groups based on similarities in the data without being told which customer belongs to which group.

This is an example of Unsupervised Learning.

### Main Tasks of Unsupervised Learning
Some common tasks performed using Unsupervised Learning are:

#### A. Clustering
Clustering is the process of grouping similar data items together based on their characteristics. The computer examines the data and places items with similar features into the same group.

*Examples:*
- Grouping customers based on shopping habits.
- Grouping students based on similar learning patterns.
- Grouping news articles based on similar topics.
- Grouping similar photographs.

#### B. Association
Association is the process of finding relationships between different items or activities in a dataset. It helps identify which items or events frequently occur together.

*Example:*
A supermarket studies its sales information and finds that customers who purchase bread often purchase butter as well.

The supermarket can use this information to understand customer buying habits and arrange related products together.

### Applications of Unsupervised Learning
- *Customer Grouping:* Grouping customers based on their interests and shopping habits.
- *Market Research:* Identifying common patterns in customer behavior.
- *News Categorization:* Grouping similar news articles together.
- *Data Analysis:* Finding hidden patterns in large amounts of information.
- *Recommendation Systems:* Identifying similarities between users or products to support recommendations.

## Reinforcement Learning
Reinforcement Learning is a type of Machine Learning in which a computer learns by performing actions and receiving rewards or penalties based on the results.

In this type of learning, the computer is not directly given the correct answer for every situation. Instead, it tries different actions and learns from the results.

Over time, it learns which actions are more useful for achieving its goal.

### How Does Reinforcement Learning Work?

Reinforcement Learning generally follows these steps:
1. *Observing the Environment:* The computer or system observes its surroundings and understands the current situation.
2. *Taking an Action:* It chooses and performs an action based on the available information.
3. *Receiving Feedback:* After performing the action, it receives a reward for a good result or a penalty for a poor result.
4. *Learning from Experience:* The system uses this feedback to understand which actions are useful and which should be avoided.
5. *Improving Actions:* By repeating this process, the system gradually learns to choose better actions to achieve its goal.

### Example: Learning to Play a Game
Imagine a computer program learning to play a simple game.
- First, the computer tries different moves.
- When it makes a good move, it receives a reward.
- When it makes a poor move, it receives a penalty.
- It remembers the results of its actions.
- After playing many times, it learns which moves help it win the game.

This is an example of Reinforcement Learning because the computer learns through actions, rewards, penalties, and experience.

### Important Terms in Reinforcement Learning
Some important terms used in Reinforcement Learning are:

#### A. Agent
An agent is the computer program or system that learns and makes decisions. *Example:* A computer program learning to play a game.

#### B. Environment
The environment is the place or situation in which the agent operates and performs actions. *Example:* The game in which the computer program is playing.

#### C. Action
An action is something the agent does to achieve its goal. *Example:* Moving a game character forward or backward.

#### D. Reward
A reward is positive feedback given to the agent when it performs a useful action. *Example:* Receiving points for completing a game level.

#### E. Penalty
A penalty is negative feedback given when the agent performs an unsuccessful or unwanted action.*Example:* Losing points for making a wrong move.

### Applications of Reinforcement Learning
- *Game Playing:* Teaching computers to play games and improve their performance.
- *Robotics:* Helping robots learn how to move and perform tasks.
- *Traffic Management:* Helping control traffic signals to reduce congestion.
- *Self-Driving Technology:* Helping vehicles make decisions while navigating different situations.
- *Resource Management:* Helping systems make better use of available resources.

## Difference Between the Three Types of Machine Learning
| Supervised Learning | Unsupervised Learning | Reinforcement Learning |
|---|---|---|
| Learns using labelled data. | Learns using unlabelled data. | Learns through actions and feedback. |
| Correct answers are provided during training. | Correct answers are not provided. | Rewards and penalties guide learning. |
| Finds relationships between inputs and known answers. | Finds patterns, similarities, and groups in data. | Learns which actions produce better results. |
| Commonly used for classification and regression. | Commonly used for clustering and association. | Commonly used for decision-making and action-based tasks. |
| Example: Identifying spam emails. | Example: Grouping customers by shopping habits. | Example: Teaching a computer to play a game. |