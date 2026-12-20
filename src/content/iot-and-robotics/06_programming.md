# Programming in Robotics
Robots are machines that perform different tasks by following instructions. But how do they know when to move, stop, turn, or pick up an object?

They follow instructions given to them through *programming*.

Let's understand how programming works and how it helps robots perform different tasks.

## What Is Programming?
Have you ever followed instructions to complete a task, such as assembling a toy or playing a game?

A computer or robot also needs instructions to know what to do.

*Programming is the process of writing instructions that tell a computer or electronic device what to do and how to do it.* These instructions are written using special languages called *programming languages*.

In robotics, programming helps us tell robots how to move, use their sensors, respond to their surroundings, and perform different tasks.

Robots follow instructions written in programming languages or created using visual programming tools.

## What Is an Algorithm?
Before writing a program, we need to understand what steps are required to complete a task.

For example, imagine you want a robot to move forward. What should it do first? What should happen next?

The steps needed to complete this task are called an algorithm.

*An algorithm is a step-by-step set of instructions used to solve a problem or complete a task.*

Let's understand this with an example.
*Example: Algorithm for Making a Robot Move Forward*
1. Start.
2. Turn on the robot.
3. Activate the left motor.
4. Activate the right motor.
5. Keep both motors running to move forward.
6. Stop when the required condition is met.
7. End.

An algorithm helps us plan what a robot should do before writing the actual program.

## What Is a Flowchart?
We have learned that an algorithm explains the steps needed to complete a task.

But what if we want to show those steps using a diagram instead of writing them in sentences?

This is where a flowchart becomes useful.

*A flowchart is a diagram that shows the steps and decisions involved in completing a task or solving a problem.*

It uses different shapes and arrows to show how a process works and in which direction it moves.

*Some common flowchart symbols are:*
| Symbol | Name | Purpose |
|---|---|---|
| Oval | Start/End | Shows where a process begins or ends. |
| Rectangle | Process | Shows an action or instruction. |
| Diamond | Decision | Shows a question with different possible answers. |
| Arrow | Flow Line | Shows the direction of the process. |
| Parallelogram | Input/Output | Shows information being received or displayed. |

*Example: Algorithm for an Obstacle-Avoiding Robot*
Imagine a robot that moves forward but stops and turns whenever it detects an obstacle.

The process can be explained as follows:
1. Start the robot.
2. Measure the distance to the object ahead.
3. Check whether an obstacle is nearby.
4. If *Yes*, stop the robot, turn, and measure the distance again.
5. If *No*, continue moving forward.
6. Repeat the process.

This process continues while the robot is operating.

> **Remember:** An algorithm explains the steps using words, while a flowchart represents those steps using shapes and arrows.

## Programming Languages Used in Robotics
Just as humans use different languages to communicate, computers and robots use programming languages to receive instructions.

There are different programming languages and tools used in robotics. Some commonly used ones are:

*1. Scratch*
Scratch is a visual programming tool that allows users to create programs by joining different blocks together instead of writing code.

It is especially useful for beginners who are learning programming for the first time.

*2. Arduino C/C++*
Arduino commonly uses C/C++ along with special libraries and functions to write programs for its boards. It is widely used to control components such as sensors, motors, LEDs, and buzzers.

*3. Python*
Python is a popular programming language known for its simple and easy-to-read syntax.

It is used in robotics, automation, artificial intelligence, data processing, and computer vision.

*4. MicroPython*
MicroPython is a smaller version of Python designed to run on microcontrollers.

It allows us to write Python programs for small electronic boards such as ESP32 and other supported microcontrollers.

## Basic Programming Concepts
Before programming a robot, we need to understand a few basic programming concepts.

Let's explore some of the most important ones.

*A. Variables*
Imagine you want to store the distance measured by a robot's sensor. Where would you keep that information?

In programming, we use something called a variable.

*A variable is a named place used to store information that a program can use.*
For example:
```python
distance = 15
```

Here:
- `distance` is the name of the variable.
- `15` is the value stored in it.

The robot can use this value to decide what to do next.

*B. Conditions*
Imagine a robot moving forward. It needs to stop if an obstacle comes too close.

How can we tell the robot to do this?

We use conditions!

*Conditions allow a program to make decisions based on whether something is true or false.*
For example:
```python
if distance < 10:
    stop()
```

Here, the robot checks whether the distance is less than 10 units.

- If the condition is true, the robot stops.
- If the condition is false, it does not execute this instruction.

*C. Loops*
Imagine a robot that needs to check for obstacles continuously while moving.

Would we write the same instructions again and again?

No! We can use loops.

*A loop is used to repeat a set of instructions multiple times.*

For example, a robot can repeatedly:
- Check for obstacles.
- Measure the distance.
- Decide whether to move or stop.

This allows the robot to keep checking its surroundings without writing the same instructions repeatedly.

*D. Functions*
Imagine a robot needs to move forward several times during a task.

Instead of writing all the movement instructions every time, we can put them together and give them a name.

This is called a function.

*A function is a group of instructions written together to perform a particular task. It can be used whenever that task is needed.*

For example:
```python
def move_forward():
    left_motor_on()
    right_motor_on()
```

Here, `move_forward()` is the name of the function. Whenever the program calls this function, the instructions inside it are executed.

Functions help us organize programs and avoid repeating the same code.

## Open-Loop Control
Imagine switching on a fan and letting it run for a fixed amount of time without checking whether the room has become cool.

The fan simply follows the instruction given to it.

This is similar to how open-loop control works.

*Open-loop control is a method in which a system performs an action without checking the result or using feedback to adjust its operation.*

In simple words, the system follows instructions without checking whether the desired result has been achieved.

*Example:*
A robot is programmed to:
1. Move forward for three seconds.
2. Stop.
3. Turn right.

The robot follows these instructions without checking how far it has actually travelled.

Even if the robot moves a shorter or longer distance than expected, it does not automatically correct its movement.

## Closed-Loop Control
Now imagine filling a water bottle using an automatic system.

The system checks the water level and stops filling when the bottle becomes full.

It does not simply run for a fixed amount of time. It checks the result and adjusts its action.

This is similar to closed-loop control.

*Closed-loop control is a method in which a system uses feedback to check its actual result and adjust its operation to achieve the desired result.*

*Example:*
Imagine a robot that needs to travel a distance of 50 centimetres.
1. The robot starts moving.
2. Sensors or wheel encoders measure how far it has travelled.
3. The controller compares the measured distance with the required distance.
4. The robot adjusts its movement if necessary.
5. It stops when the target distance is reached.

In this way, the robot uses feedback to control its movement more accurately.
*Physical Analogy:*
- *Open-Loop Control:* You turn on a water tap for ten seconds without checking how much water has entered a container.
- *Closed-Loop Control:* You keep checking the water level and stop filling when the container reaches the required level.

## What Is Feedback?
We have learned that closed-loop control uses feedback to adjust a system's operation.

But what exactly is feedback?

*Feedback is information about the result of an action that is sent back to the system so it can check its performance and make adjustments when needed.*

In robotics, feedback helps robots understand whether they are performing a task correctly.

*Example:*
Imagine a robot that needs to move at a particular speed.
- The robot uses sensors or encoders to measure its actual speed.
- The controller checks whether the robot is moving at the required speed.
- If the robot is moving too slowly, the controller can increase the motor power.
- If the robot is moving too fast, the controller can reduce the motor power.

This information helps the robot maintain its required speed.

Feedback makes robots more accurate and helps them respond to changes in their surroundings.

## Autonomous vs Remote-Controlled Robots
We know that robots can perform tasks automatically or with human control.

Based on how they are controlled, let's understand two common types of robots.

*A. Autonomous Robots*
An autonomous robot is a robot that can perform tasks and make certain decisions using its programming and available information without needing continuous human control.

It can use sensors to understand its surroundings and respond accordingly.

*Example:* A robotic vacuum cleaner can move around a room, detect obstacles, and clean the floor without someone controlling every movement.

*B. Remote-Controlled Robots*
A remote-controlled robot is a robot that is operated by a human using a controller or another communication device.

The robot performs actions based on the instructions received from the human operator.

*Example:* A small robot controlled using a wireless remote can move forward, backward, left, and right when the operator presses the corresponding buttons.

> *Remember:* Autonomous robots can perform tasks without continuous human control, while remote-controlled robots depend on a human operator to control their actions.