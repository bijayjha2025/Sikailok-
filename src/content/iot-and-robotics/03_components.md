# Components of an IoT System
Have you ever wondered what makes a smart device work?

For example, how does a smart light know when to turn on? How does a smartwatch collect information and show it on your phone?

An IoT system uses different components that work together to perform these tasks.

*In general, an IoT system has six important components:*

## A. Sensors
Have you ever used a thermometer to check your body temperature? A thermometer measures temperature and gives us information about it.

A sensor works in a similar way.

*A sensor is a device that detects or measures something from its surroundings and collects information that a system can use.* Sensors help IoT devices understand what is happening around them.

*Some common examples of sensors are:*
- *Temperature Sensor:* Measures how hot or cold something is.
- *Light Sensor:* Detects how much light is present.
- *Motion Sensor:* Detects movement around it.
- *Humidity Sensor:* Measures the amount of moisture in the air.
- *Soil Moisture Sensor:* Measures how much water is present in the soil.
- *Ultrasonic Sensor:* Measures the distance of an object using sound waves.

## B. Controller
Imagine a smart room where a sensor detects that the room is too hot. But how does the system decide what to do next?

This is where the controller comes in.

*A controller is the brain of an IoT system. It receives information from sensors, processes that information, and gives instructions to other components to perform different tasks.* In simple words, the controller decides what should happen based on the information it receives and the instructions it has been programmed to follow.

*Some examples of controllers are:*
- Arduino boards
- ESP32 boards
- Other microcontroller-based boards

## C. Actuators
We know that sensors collect information and controllers decide what should happen.

But what actually performs the physical task?

That is the job of an actuator.

*An actuator is a component that performs a physical action when it receives instructions from a controller.*

It helps a system do things such as moving, rotating, opening, closing, or producing sound.

*Some examples of actuators are:*
- *Motor:* Produces movement or rotation.
- *Buzzer:* Produces sound.
- *LED:* Produces light.
- *Servo Motor:* Moves to a particular position, such as opening or closing a small door.
- *Water Pump:* Moves water from one place to another.

## D. Connectivity
Imagine your smartwatch collecting information about your daily activities. How does that information reach your smartphone?

It needs a way to communicate!

*Connectivity allows IoT devices to connect and communicate with other devices or systems. It helps them send and receive information.*

IoT devices use different technologies to communicate. Some common ones are:
- *Wi-Fi:* Allows devices to connect wirelessly to a local network and often access the Internet. *Example:* A smart camera sending information through a home Wi-Fi network.

- *Bluetooth:* Allows nearby devices to communicate wirelessly over short distances. *Example:* A smartwatch sharing information with a smartphone.

- *Cellular Networks:* Allow devices to communicate using mobile networks such as 4G and 5G. *Example:* A vehicle tracking device sending its location using a mobile network.

- *Zigbee:* A wireless technology commonly used to connect smart home devices while using very little power. *Example:* Smart bulbs communicating with a home automation hub.

- *LoRaWAN:* A technology that allows devices to communicate over long distances while using very little power. *Example:* Sensors spread across a large farm sending information to a monitoring system.

## E. Cloud Computing

Imagine a farmer who has installed many sensors across a large field. These sensors collect information about soil moisture, temperature, and other conditions.

Where can all this information be stored so that the farmer can access it whenever needed?

This is where cloud computing becomes useful.

*Cloud computing allows devices to use powerful computers called servers over the Internet to store, process, and manage information.*

Instead of storing and processing everything on the IoT device itself, information can be sent to these servers. Users can then access the information whenever they need it.

*Some examples of how cloud computing is used in IoT are:*
- Storing temperature records online.
- Viewing sensor readings using a smartphone.
- Analyzing information collected from multiple devices.
- Keeping records of farming conditions over time.

## F. User Interface
Have you ever used a mobile application to control a smart television or check information from a smartwatch?

The screen or application you use to interact with the device is called a *User Interface (UI)*.

*A user interface allows people to interact with an IoT system. It displays information and allows users to monitor or control connected devices.*

Users can interact with an IoT system through different devices and applications.

*Some examples of user interfaces are:*
- Mobile applications
- Computer dashboards
- Web applications
- Touchscreens
- Control buttons

## Let's Understand How These Components Work Together!
Now that we know about the different components of an IoT system, let's understand how they work together using a simple example.

*Example: Smart Room Temperature Monitoring System*
Imagine a smart room that can measure its temperature and automatically turn on a fan when the room becomes too hot.

Here is how its components work:
1. *Sensor:* A temperature sensor measures the temperature of the room.
2. *Controller:* The controller receives the temperature information and checks whether the room is too hot.
3. *Connectivity:* The information can be sent through Wi-Fi to another device or system.
4. *Cloud Computing:* The temperature readings can be stored on a cloud server for future use.
5. *User Interface:* A mobile application displays the room temperature so the user can check it.
6. *Actuator:* If the temperature becomes too high, the controller can send an instruction to turn on the fan.

In this way, all the components work together to make the room temperature monitoring system smart and useful.

> **Remember:** Not every IoT system needs all six components. Some systems may work without cloud computing or even without an Internet connection. The components used depend on what the system is designed to do.