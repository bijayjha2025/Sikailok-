# Concept of IP addressing 

## IP Address
IP stands for Internet Protocol. An IP address is a unique number given to every device connected to a network. Without an IP address, devices in a network cannot identify each other and data would have no idea where to go.

There are two versions of IP addresses currently: IPv4 and IPv6. 
### a. IPv4 (Internet Protocol Version 4)
IPv4 is the older version of the IP address system. It was introduced in 1981. An IPv4 address is made up of 32 bits. These 32 bits are divided into 4 groups, and each group is called an octet because it has 8 bits. These four groups are separated by dots. Each group is written as a number between 0 and 255, giving us addresses like 0.0.0.0 all the way to 255.255.255.255. Because of this, IPv4 is easier to understand and since its founding, it has been working reliably for decades. Since IPv4 uses 32 bits, the total number of possible addresses is 232, which equals roughly 4.3 billion addresses. Since the world has more than 8 billion people and each person owns multiple devices, these addresses are simply not enough, which is the biggest problem with IPv4. Also, security was not built into it from the start. 

### b. IPv6 (Internet Protocol Version 6) 
IPv6 was introduced in 1998 and is slowly replacing IPv4 across the world. An IPv6 address is made up of 128 bits. This is four times larger than IPv4. These 128 bits are divided into 8 groups, and each group has 16 bits. The groups are separated by colons. Each group is written in hexadecimal format, meaning it uses numbers 0 to 9 and letters A to F. An example of IPv6 address is 2001:0db8:85a3:0000:0000:8a2e:0370:7334. Since IPv6 uses 128 bits, the total number of possible addresses is 2 to the power of 128 that is practically unlimited. This solves the shortage problem completely. Also, there is built in security in IPv6 and it supports more efficient routing of data. At the same time, it also has enhanced support for modern features like mobile internet and IoT devices. However, it is more complex and harder to read compared to IPv4. Not all older devices and systems support it yet.

### Comparison of IPv4 and IPv6 
| Feature | IPv4 | IPv6 |
|---------|------|------|
| Address size | It has 32 bits address length. | It has 128 bits address length |
| Address format | It is represented in decimal(0-9), separated by dots | It is represented in hexadecimal, separated by colons (0-9 and A-F) |
| Total addresses| It can generate around 4.3 billion address space |  It can generate almost unlimited address space |
| Example | 192.168.1.1 | 2001:db8∷1 (double colon replaces a group of consecutive zeros) |
| Security | Encryption and Authentication facility is not provided. | Encryption and Authentication are provided |
| Complexity | It is simple and easy to read | It is more complex to read |
| It supports manual and DHCP address configuration. | It supports auto and renumbering address 
configuration. |

## Public IP address and Private IP address 
Public IP address is the address given to our network by the Internet Service Provider (ISP). It is unique across the entire internet. Whereas, Private IP address is the address used inside a local network (LAN). The router assigns private IPs to devices inside our home. This address is not visible to the outside internet. When you check your IP on Google, it shows your public IP. When you check your IP in your device settings, it usually shows 
your private IP.

Common private IP ranges in IPv4:
- 10.0.0.0 to 10.255.255.255: For large networks
- 172.16.0.0 to 172.31.255.255: Medium networks
- 192.168.0.0 to 192.168.255.255: Home/small networks 

### Default Gateway 
It is a network device, usually a router, that connects a local network to other networks or the internet. It serves as an access point through which data is sent when a device on one network wants to communicate with a device on another network. In simple, it acts like a bridge between our local network and external network, ensuring that data reaches the correct destination outside the network. 

Roles: 
#### a. Connects local network to external network 
#### b. Routes data packets 
#### c. Manages network traffic 
#### d. Provides network security 
#### e. Translates IP address 