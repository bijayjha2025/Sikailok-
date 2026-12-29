# Network Topologies
## Network Topology
Network topology refers to the physical or logical arrangement of devices and connections within a computer network. It explains how computers, cables and other network devices are connected. For example, computers in a school laboratory may all connect to one central switch. This arrangement is called star topology..

Similarly, network devices can be arranged in different patterns.

## Physical Topology
Physical topology describes how network devices and cables are physically arranged. For example, computers connected to a central switch form a physical star arrangement.

## Logical Topology
Logical topology describes how information travels between devices within a network, regardless of their physical arrangement. Example: Two networks may have a similar physical arrangement but use different methods of handling data communication.

## Types of Network Topology
## A. Bus Topology
Bus topology is a network arrangement in which all computers are connected to a single main cable called the backbone cable. Data travels along the main cable and is received by the intended device. Only one computer can send data at a time. If two computers try to send data at the same moment, collision occurs. When one computer sends data, it travels along the cable and every computer receives it. But only the computer having the matching address accepts the data and others ignore it. In this topology, both ends of the backbone cable are usually closed with terminators to stop the signal from bouncing back.

Advantages
##### a. Since it has very simple structure, it is easy to set up.
##### b. It requires less cable than some other topologies.
##### c. It is relatively inexpensive for small networks.

Disadvantages
#### a. If the main backbone cable fails, the entire network may stop working.
#### b. With the addition of computers, the network becomes slow 
#### c. Troubleshooting can be difficult. It is difficult to find where the problem is.

## B. Star Topology
Star topology is a network arrangement in which all devices are connected to a central networking device, usually a switch or hub. In this, each computer has its own dedicated cable which is connected to the central device. All communication between connected devices passes through the central device. When one computer wants to send data to another, it first sends it to the central hub. The hub then sends it to the correct computer. If the central device is hub, it works in half duplex mode whereas if it is a switch, it works in full duplex. So, switch is preferred over hub.

Advantages
- It is easy to install and manage.
- It is easy to identify problems.
- Failure of one connected cable usually affects only that device.
- Very easy to add or remove a computer without disturbing the rest 
- Hub can be upgraded easily. 

Disadvantages
- Failure of the central device can interrupt the entire network.
- Requires more cable compared to the bus topology.
- It is expensive since the hub or switch costs money.
- Performance is based on the hub that is it depends on its capacity

Example
A school computer laboratory where all computers connect to a central switch commonly uses star topology.


## C. Ring Topology
A ring topology is a type of network structure where all computers are connected in a closed loop like a circle. Each computer in this is connected to exactly two other computers, one on each side. Data travels in one direction around the ring. Each computer checks if the data is for it. If not, it passes it to the next computer. It uses a special process called token passing. A computer can only send data when it holds the token. This prevent data collision and makes sure that a data is only transmitted by one device at a time. Data travels around the ring according to the network's communication method.

Advantages
- Data flows in an orderly manner, so there is less chance of collision 
- Works well even when many computers are connected 
- Cheap to install 
- Each device has a defined connection to neighbouring devices.

Disadvantages
- A failure in a basic single ring may interrupt the network.
- Adding or removing devices can be difficult.
- Troubleshooting may be complicated.

Example
Some older communication networks used ring topology.

## D. Mesh Topology
Mesh topology is a network arrangement in which devices are connected through multiple communication paths. There are direct links between devices.

In a full mesh topology, every device is directly connected to every other device.

In a partial mesh topology, only some devices have multiple direct connections.

Advantages
- Since it provides multiple communication paths, even if one link fails, data can take another path. So, it is very reliable 
- It can continue operating even if some connections fail.
- It offers high reliability in suitable designs.
- Data can be sent on multiple paths at the same time.
- Problems are easy to find.
- Provides security and privacy

Disadvantages
- It requires many connections in a full mesh.
- Installation can be expensive.
- Very difficult to set up and manage 

Example
Some wireless mesh networks use multiple interconnected access points to improve network coverage.

## E. Tree Topology
It is also known as hierarchical topology. It is the most common form of network topology in use presently. Tree topology is a combination of bus and star topology so has characteristics of both of them. There is one main cable (like bus topology) and from that, groups of star-connected computers branch off. It looks like a tree with branches. A central device connects to other network devices, which then connect to additional devices.

Advantages
- It is suitable for larger networks.
- It is easy to expand in a planned structure.
- Supports hierarchical network management.
- Error detection can be easily done.
- It is also easy to manage and maintain.

Disadvantages
- Failure of an important central device may affect multiple sections.
- Requires more cables and networking equipment.
- Installation and maintenance can be costly.

Example
A large school network with one main switch connected to several smaller switches can use a tree-like arrangement.

## F. Hybrid Topology 
Hybrid topology is simply a combination of two or more different types of topology used together in one network. It helps to use advantages of each topology and reduce the drawbacks. It is mostly applicable or used in large enterprise networks since it is very flexible, reliable, and scalable.

Advantages: 
- Very flexible as we can design it to suit our needs.
- Reliable and easy to scale up

Disadvantages: 
- Complex to design and set up.
- Expensive