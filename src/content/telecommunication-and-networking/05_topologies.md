# Network Topologies
## What Is Network Topology?
Network topology refers to the physical or logical arrangement of devices and connections within a computer network. It explains how computers, cables and other network devices are connected. For example, computers in a school laboratory may all connect to one central switch. This arrangement is called star topology.

Simple analogy:
Think about the roads in a city. Some roads meet at a central point, while others form a circular route or connect many different locations.

Similarly, network devices can be arranged in different patterns.

## Types of Network Topology
The commonly studied topologies are:
1. Bus topology.
2. Star topology.
3. Ring topology.
4. Mesh topology.
5. Tree topology.

## Bus Topology
Bus topology is a network arrangement in which all computers are connected to a single main cable called the backbone cable. Data travels along the main cable and is received by the intended device.

Advantages
- Simple structure.
- Requires less cable than some other topologies.
- Relatively inexpensive for small networks.

Disadvantages
- If the main backbone cable fails, the entire network may stop working.
- Network performance may decrease when many devices communicate.
- Troubleshooting can be difficult.

Example
Older small computer networks sometimes used bus topology.

## Star Topology
Star topology is a network arrangement in which all devices are connected to a central networking device, usually a switch or hub. All communication between connected devices passes through the central device.

Advantages
- Easy to install and manage.
- Easy to identify problems.
- Failure of one connected cable usually affects only that device.
- Devices can be added or removed easily.

Disadvantages
- Failure of the central device can interrupt the entire network.
- Requires more cable than some other topologies.
- Installation may cost more than a basic bus network.

Example
A school computer laboratory where all computers connect to a central switch commonly uses star topology.

## Ring Topology
Ring topology is a network arrangement in which each device is connected to two neighbouring devices, forming a closed circular path.

Data travels around the ring according to the network's communication method.

Advantages
- Provides an organized communication path.
- Can provide predictable access in certain ring systems.
- Each device has a defined connection to neighbouring devices.

Disadvantages
- A failure in a basic single ring may interrupt the network.
- Adding or removing devices can be difficult.
- Troubleshooting may be complicated.

Example
Some older communication networks used ring topology.

## Mesh Topology
Mesh topology is a network arrangement in which devices are connected through multiple communication paths.

In a full mesh topology, every device is directly connected to every other device.

In a partial mesh topology, only some devices have multiple direct connections.

Advantages
- Provides multiple communication paths.
- Can continue operating even if some connections fail.
- Offers high reliability in suitable designs.

Disadvantages
- Requires many connections in a full mesh.
- Installation can be expensive.
- Configuration and maintenance can be complex.

Example
Some wireless mesh networks use multiple interconnected access points to improve network coverage.

## Tree Topology
Tree topology is a network arrangement that organizes devices in a hierarchical structure. It combines features of star topology and a branching arrangement.

A central device connects to other network devices, which then connect to additional devices.

Advantages
- Suitable for larger networks.
- Easy to expand in a planned structure.
- Supports hierarchical network management.

Disadvantages
- Failure of an important central device may affect multiple sections.
- Requires more cables and networking equipment.
- Installation and maintenance can be complex.

Example
A large school network with one main switch connected to several smaller switches can use a tree-like arrangement.

## Physical Topology
Physical topology describes how network devices and cables are physically arranged. For example, computers connected to a central switch form a physical star arrangement.

## Logical Topology
Logical topology describes how information travels between devices within a network, regardless of their physical arrangement.
Example: Two networks may have a similar physical arrangement but use different methods of handling data communication.

## What Is Network Architecture?
Network architecture refers to the overall design and organization of a computer network.It explains how devices communicate, share resources and provide services to each other.

Two commonly studied network architectures are:
1. Peer-to-peer architecture.
2. Client-server architecture.

## Peer-to-Peer Network
A peer-to-peer (P2P) network is a network in which connected computers can share resources directly with one another without depending on a dedicated central server.

Each computer can act as both a client and a provider of resources.

Advantages
- Simple to set up for small networks.
- Does not require a dedicated server.
- Can be inexpensive.
- Devices can share resources directly.

Disadvantages
- Security management can be difficult.
- There is no central control.
- Managing large numbers of devices becomes complicated.
- Resource availability depends on individual computers.

Example
Two computers sharing files directly over a local network.

## Client-Server Network
A client-server network is a network in which one or more central computers called servers provide services or resources to other computers called clients.

A client requests a service, and the server processes the request and provides the required information.

Example:

When a student opens an educational website:
1. The student's device acts as a client.
2. The client sends a request to the web server.
3. The server processes the request.
4. The server sends the requested website information.
5. The browser displays the website.

Advantages
- Centralized management.
- Easier data control.
- Better opportunities for centralized security.
- Suitable for larger networks.
- Resources can be managed centrally.

Disadvantages
- Requires server infrastructure.
- Installation and maintenance can be expensive.
- Server failure may interrupt services.
- Requires proper management.