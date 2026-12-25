# Network Protocols
What Are Network Protocols?
A network protocol is a set of rules that determines how devices communicate and exchange information over a network.

When two people communicate, they need a common language to understand each other.

Similarly, computers need common rules to exchange information correctly.

These rules are called network protocols.

Examples:
- TCP.
- IP.
- UDP.
- HTTP.
- HTTPS.
- FTP.
- SMTP.

## Why Are Network Protocols Needed?
Imagine two people speaking completely different languages without understanding each other.

Communication would become difficult.

Similarly, computers need common communication rules to exchange information.

Network protocols help by:
1. Defining how information is transmitted.
2. Identifying the source and destination.
3. Organizing data into suitable formats.
4. Managing communication between devices.
5. Helping detect transmission problems.
6. Supporting secure communication where appropriate.

## What Is Data Transmission?
Data transmission is the process of transferring digital information from one device to another through a communication medium.

For example, when you send a photograph to a friend, the information travels through a communication network and reaches the receiving device.

Data can be transmitted through:
- Copper cables.
- Optical fibre cables.
- Wi-Fi.
- Mobile networks.
- Satellite communication.

## What Are Data Packets?
A data packet is a small unit of information transmitted across a computer network. Large information is often divided into smaller packets before transmission. Each packet contains information needed for communication.

A simplified packet may contain:
- Source information: Identifies where the data comes from.
- Destination information: Identifies where the data should go.
- Control information: Helps manage communication.
- Payload: Contains the actual data being transmitted.

## Why Is Data Divided Into Packets?
Dividing information into packets helps networks transmit information efficiently.

For example:
- Large files can be transferred in smaller units.
- Different packets can travel through available network paths.
- Lost packets can sometimes be retransmitted.
- The receiving system can reassemble the information.

Physical analogy:

Imagine sending a large book to someone through a delivery service.

Instead of sending the entire book as one huge package, you divide it into several smaller parcels.

Each parcel carries part of the book and information about its destination.

The receiver collects the parcels and arranges them to obtain the complete book.

Data packets work in a similar way.

## What Is Internet Protocol (IP)?
IP stands for Internet Protocol. It is a network protocol responsible for addressing and routing data packets so that they can travel from a source to a destination.

Its main functions include:
- Providing logical addressing.
- Helping identify source and destination devices.
- Supporting packet forwarding across networks.

IP does not guarantee that every packet will reach its destination.

It works with other protocols to support communication.

## What Is Transmission Control Protocol (TCP)?
TCP stands for Transmission Control Protocol. It is a transport-layer protocol that helps applications exchange data reliably.

TCP establishes a connection between communicating endpoints before transferring data.

Its major functions include:
- Establishing connections.
- Dividing data into manageable segments.
- Detecting lost or damaged data.
- Retransmitting missing data when necessary.
- Arranging received data in the correct order.
- Controlling the amount of data sent.

Example: TCP is commonly used for web communication and file transfers where reliable delivery is important.

## What Is User Datagram Protocol (UDP)?
UDP stands for User Datagram Protocol. It is a transport-layer protocol that allows data to be sent without establishing a connection first.

It has less communication overhead than TCP. UDP does not provide built-in guarantees of delivery, ordering or retransmission. It is useful when low delay is important.

Examples of applications include:
- Real-time voice communication.
- Online gaming.
- Live streaming.
- Certain DNS communication.

Example: During a live voice call, receiving the latest audio quickly may be more important than retransmitting every missing piece of older audio.

## Difference Between TCP and UDP
|TCP|	UDP|
|---|------|
|Connection-oriented.|	Connectionless.|
|Provides reliable data delivery mechanisms.|	Does not guarantee delivery.|
|Supports retransmission of missing data.|	Does not provide built-in retransmission.|
|Maintains data order.|	Does not guarantee data order.|
|Has more communication overhead.|	Has less communication overhead.|
|Used when reliability is important.|	Useful when low delay and simplicity are important.|

## What Is HTTP?
HTTP stands for Hypertext Transfer Protocol. It is a communication protocol used to transfer information between web browsers and web servers.

When you open a website, the browser sends an HTTP request to the server.The server processes the request and sends a response. HTTP helps browsers and servers communicate.

## What Is HTTPS?
HTTPS stands for Hypertext Transfer Protocol Secure. It is the secure version of HTTP.

HTTPS uses encryption through TLS (Transport Layer Security) to protect communication between a browser and a web server.

It helps protect information from being easily read or changed during transmission.

Examples:
- Online banking.
- Shopping websites.
- Login pages.
- Government websites.

## Difference Between HTTP and HTTPS
HTTP	HTTPS
Does not provide encryption by itself.	Uses TLS to protect communication.
Data may be transmitted without transport encryption.	Data is encrypted during transmission.
Provides basic web communication.	Provides protected web communication.
Does not use TLS security.	Uses TLS security.
Important: HTTPS helps protect communication, but it does not guarantee that a website itself is honest or trustworthy.

## What Is FTP?
FTP stands for File Transfer Protocol. It is a network protocol used to transfer files between computers over a network.

It can be used to:
- Upload files.
- Download files.
- Manage files on a remote server.
Traditional FTP does not encrypt information by default. More secure alternatives include SFTP and FTPS.

## What Is SMTP?
SMTP stands for Simple Mail Transfer Protocol. It is a protocol used to send e-mails from one mail system to another. For example, when you send an e-mail to your teacher, SMTP helps transfer the message through mail servers.

Other e-mail protocols, such as IMAP and POP3, are commonly used to retrieve or synchronize received messages.

## What Is TCP/IP?
TCP/IP stands for Transmission Control Protocol/Internet Protocol.

It is a collection of communication protocols that allows different devices and networks to communicate over the Internet.

TCP/IP provides a common foundation for Internet communication.

Basic Working of TCP/IP
The TCP/IP model is commonly explained using four layers.

1. Application Layer
Provides network services used by applications.

Examples:
- HTTP.
- HTTPS.
- FTP.
- SMTP.
- DNS.

2. Transport Layer
Manages communication between applications.

Examples:
- TCP.
- UDP.

3. Internet Layer
Handles logical addressing and packet routing.

Example:
- IP.

4. Network Access Layer
Handles communication over the physical or local network connection.

Examples:
- Ethernet.
- Wi-Fi.

## How Network Protocols Work Together
Consider opening a secure website.
1. The browser uses DNS to find the website's IP address.
2. IP helps route packets towards the server.
3. TCP may provide reliable transport for the communication.
4. TLS helps secure the connection.
5. HTTP communicates the browser's request and server's response.
6. The browser displays the received website content.
The exact protocol combination depends on the technologies being used. For example, HTTP/3 uses QUIC over UDP rather than TCP.