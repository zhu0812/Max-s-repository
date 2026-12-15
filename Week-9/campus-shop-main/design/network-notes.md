# Week 9: network notes

 

## My shop in the Network tab

| Name | Status | Type | Size |

|---|---|---|---|
| index.html?vscode-livepreview=true | 200 | document | 2.8 kB |
| style.css | 200 | stylesheet | 2.3 kB |
| script.js | 200 | script | 3.2 kB |
 

## Headers

Host (request):127.0.0.1:3000

Server (response):SimpleHTTP/0.6Python/3.9.6

Content-type (response):text/html;charset=UTF-8

 

## gitee.com

Number of requests:116

Remote Address of the first row:180.76.198.77:443

Protocol:h2

Certificate issued to / by / valid until:github.com/TrustAsia TLS RSA CA/Dec 20,2026

Timing: DNS lookup, Initial connection, SSL:3ms,28ms,52ms

 

## nslookup

| Name | Address I got |

|---|---|
| github.com | 20.205.243.166|
 

## ping

Website:github.com - 4 packets trasmitted, 4 received, 0% packet loss

My phone (on the hotspot):172.20.10.2 - 4 packets trasmitted, 4 received , 0 % packet loss

 

## Login test

GET: where I saw the password :visible in the URL query string

POST: where I saw the password :DevTools Network tab,click the login request,Payload

 

## Why HTTPS matters (my own words)
Plain HTTP sends everything as readable text across the network, so anyone on the same Wi-Fi or between the client and server can read passwords, cookies, and page content, or tamper with it. HTTPS wraps the connection in TLS encryption and uses a certificate signed by a trusted authority to prove the server's identity, so eavesdroppers only see scrambled data and cannot impersonate the website.