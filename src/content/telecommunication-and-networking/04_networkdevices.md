# Network Devices

## What Are Network Devices?
Network devices are hardware components used to connect computers and other digital devices and help them communicate with each other. They perform different tasks, such as connecting devices, forwarding data, extending network coverage and providing the internet connectivity.

> Some popular examples are Modem, Router, Switch, Hub, Repeater, Bridge, Gateway, Network Interface Card (NIC), Wireless Access Point (WAP).

## Network Interface Card (NIC)
A Network Interface Card (NIC) is a hardware component that allows a computer or another device to connect to a network. It provides a connection through which a device can send and receive information.

NICs can be of two main types:
- Wired NIC: Uses a physical cable, usually an Ethernet cable, to connect to a network.
- Wireless NIC: Uses wireless signals to connect to a network.

Example: A desktop computer uses an Ethernet network card to connect to a school network.

## Modem
A modem is a communication device that converts signals into suitable forms for transmission and reception over a communication system.

The word modem comes from:
- Modulator: Converts digital information into suitable signals for transmission.
- Demodulator: Converts received signals back into digital information.

A modem helps establish communication between a user's network and an Internet service provider through the supported connection technology.

Example: A broadband modem helps connect a home network to an Internet service.

Important: A modem and a router perform different functions, although many modern home devices combine both functions in one unit.

## Router
A router is a networking device that connects different networks and forwards data packets towards their destinations. It helps devices in a home or school network communicate with other networks, including the Internet.

Main functions:
- Connects different networks.
- Forwards data packets.
- Helps devices access the Internet.
- Can provide wireless connectivity.
- Helps manage network traffic.

Example: A home Wi-Fi router connects smartphones, laptops and other devices to the home network and provides access to the Internet.

Physical analogy: A router works somewhat like a traffic controller. It helps direct information towards the appropriate destination.

## Switch
A switch is a networking device used to connect multiple devices within a Local Area Network (LAN). It receives data and forwards it to the appropriate connected device.

Unlike a basic hub, a switch can identify the destination device using its MAC address.

Main functions:
- Connects multiple devices.
- Forwards data within a network.
- Reduces unnecessary data transmission.
- Helps organize communication in a LAN.
Example: A school computer laboratory may use a switch to connect many computers together.

## Hub
A hub is a basic networking device used to connect multiple computers in a network.

When a hub receives data from one connected device, it sends that data to all other connected devices.

It does not identify the specific destination device.

Example: If one computer sends information through a hub, all devices connected to that hub receive the transmitted signals, even if the information is intended for only one device.

Hubs are now mostly replaced by switches in modern computer networks.

## Repeater
A repeater is a networking device that receives a signal and regenerates it so that it can travel a longer distance.

Signals may become weak as they travel through a communication medium.

A repeater helps extend the communication distance.

Example: A Wi-Fi range extender helps improve wireless coverage in areas where the original signal is weak.

## Bridge
A bridge is a networking device that connects two or more segments of a Local Area Network (LAN).

It examines the destination MAC address of data and forwards it to the appropriate network segment.

Its main purpose is to connect network segments and manage local network traffic.

Example: A bridge can connect two sections of a local network.

## Gateway
A gateway is a device or system that connects different networks or systems and allows them to communicate.

It may perform functions such as translating between different communication protocols or systems.

Example: A computer network may use a gateway to communicate with another network that operates differently.

A router can also perform gateway functions. In many home networks, the router acts as the default gateway for connected devices.

## Wireless Access Point (WAP)
A Wireless Access Point is a networking device that allows wireless devices to connect to a wired network using Wi-Fi.

It provides wireless network coverage within a particular area.

Main functions:
- Provides wireless connectivity.
- Allows smartphones and laptops to join a network.
- Extends wireless coverage when properly configured.
- Connects wireless users to network resources.
Example: A school may install multiple access points to provide Wi-Fi throughout its buildings.

Comparison of various networking devices: 
| Devices | OSI Layer | Data Handling | Traffic Control | Intelligent Device | Example Use | Address Used | Form of Transmission |
|-----|------- |--------|---------|---------|---------|-------------|-----------|
|Repeater|Physical Layer|Only forwards signals (Half duplex)|No| No|Extending cable distance|No|Signal/bits|
|Hub|Physical Layer|Broadcasts data to all ports (Half)|No|No|Small basic LAN|No|Bits/electrical signals|
|Switch|Data Link Layer|Sends data to correct device only (full)|Yes|Yes|Modern LAN networks|MAC Address|Frame|
|Bridge|Data Link Layer|Filters traffic using MAC address (Half/full)|Limited|Partially|Connecting two LAN segments|MAC Address|Frame|
|Router|Network Layer|Routes packets using IP address (full)|High|Yes|Internet Connection| IP Address|Packet|

PS: Traffic control explains whether they control/manage traffic or not while Address specifies whether these devices uses any kind of address to transmit data or not.  