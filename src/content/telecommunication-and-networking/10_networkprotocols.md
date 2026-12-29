# Network Protocols

## Network Protocols
A network protocol is a set of rules that determines how devices communicate and exchange information over a network.

NCP (Network Control Protocol) was the first protocol
> Examples: TCP, IP, UDP, HTTP, HTTPS, FTP, SMTP

## Why Are Network Protocols Needed?
Network protocols help by:
1. Defining how information is transmitted.
2. Identifying the source and destination.
3. Organizing data into suitable formats.
4. Managing communication between devices.
5. Helping detect transmission problems.
6. Supporting secure communication where appropriate.

## What Is Internet Protocol (IP)?
IP stands for Internet Protocol. It is a network protocol responsible for addressing and routing data packets so that they can travel from a source to a destination.

Its main functions include:
- Providing logical addressing.
- Helping identify source and destination devices.
- Supporting packet forwarding across networks.

IP does not guarantee that every packet will reach its destination. It works with other protocols to support communication.

## What Is Transmission Control Protocol (TCP)?
TCP stands for Transmission Control Protocol. It is a transport-layer protocol that helps applications exchange data reliably. TCP establishes a connection between communicating endpoints before transferring data.

Its major functions include:
- Establishing connections.
- Dividing data into manageable segments.
- Detecting lost or damaged data.
- Retransmitting missing data when necessary.
- Arranging received data in the correct order.
- Controlling the amount of data sent.

Example: TCP is commonly used for web communication and file transfers where reliable delivery is important.

## What Is User Datagram Protocol (UDP)?
UDP stands for User Datagram Protocol. It is a transport-layer protocol that allows data to be sent without establishing a connection first. It has less communication overhead than TCP. UDP does not provide built-in guarantees of delivery, ordering or retransmission. It is useful when low delay is important.

Examples of applications include:
- Real-time voice communication.
- Online gaming.
- Live streaming.
- Certain DNS communication.

Example: During a live voice call, receiving the latest audio quickly may be more important than retransmitting every missing piece of older audio.

## Difference Between TCP and UDP
|TCP|	UDP|
|---|------|
|It is connection-oriented protcol, meaning a connection is first established between the sender and receive.|	It is Connectionless protocol as there is no any connection. |
|It provides reliable data delivery mechanisms.| It does not guarantee delivery.|
|It supports retransmission of missing data.|	It does not provide built-in retransmission.|
|It also maintains data order.|	It does not guarantee data order.|
|It has comparably more communication overhead.| It has less communication overhead.|
|It is used when reliability is important.|	It is useful when low delay and simplicity are considered.|

## What Is HTTP?
HTTP stands for Hypertext Transfer Protocol. It is a communication protocol used to transfer information between web browsers and web servers. When we open a website, the browser sends an HTTP request to the server.The server processes the request and sends a response. HTTP helps browsers and servers communicate.

## What Is HTTPS?
HTTPS stands for Hypertext Transfer Protocol Secure. It is the secure version of HTTP. HTTPS uses encryption through TLS (Transport Layer Security) to protect communication between a browser and a web server.

It helps protect information from being easily read or changed during transmission.

Examples:
- Online banking.
- Shopping websites.
- Login pages.
- Government websites.

## Difference Between HTTP and HTTPS
|HTTP|	HTTPS|
|---|------|
|Does not provide encryption by itself. | Uses TLS to protect communication.|
|Data may be transmitted without transport encryption. | Data is encrypted during transmission.|
|Provides basic web communication. | Provides protected web communication.|
|Does not use TLS security. | Uses TLS security.|

> Important: HTTPS helps protect communication, but it does not guarantee that a website itself is honest or trustworthy.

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
TCP/IP stands for Transmission Control Protocol/Internet Protocol. It is a collection of communication protocols that allows different devices and networks to communicate over the Internet. TCP/IP provides a common foundation for Internet communication.

Basic Working of TCP/IP
The TCP/IP model is commonly explained using four layers.
|Layers|	Roles|
|---|------|
|Application Layer | Provides network services used by applications. Examples: HTTP, HTTPS, FTP, SMTP, DNS.|
|Transport Layer | Manages communication between applications. Examples: TCP, UDP. |
|Internet Layer| Handles logical addressing and packet routing. Example: IP |
|Network Access Layer | Handles communication over the physical or local network connection. Examples: Ethernet., Wi-Fi. |