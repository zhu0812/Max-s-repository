# Week 8: hosting notes

 

## My server's log

Three lines from the terminal, and what each means:
192.168.1.23 - - [11/Dec/2026 13:20:05] "GET / HTTP/1.1" 200 -the visitor's IP
192.168.1.23 - - [11/Dec/2026 13:20:05] "GET /style.css HTTP/1.1" 200 -the time
192.168.1.23 - - [11/Dec/2026 13:20:06] "GET /script.js HTTP/1.1" 200 -the status code
## Status codes I saw

| Code | When I saw it |

|---|---|
｜200｜ OK｜ 
｜304 ｜from cache｜
｜ 404 ｜file not found｜
## The secret-notes test

What happened, and what it taught me:
the hidden page  opened directly from your phone by typing the full URL. What did you see: did it open or not? The lesson: no link does not mean private — anyone on the network who guesses the URL can read it, because a local server has no login or access control.
 

## Addresses

My laptop's IP address (on the hotspot):192.168.43.7

The address I typed on my phone:192.168.43.7:8000

My phone's address (from the server's log):192.168.43.1

 

## The visit from my phone in my log
::ffff:192.168.43.1 - - [11/Dec/2026 13:40:53] "GET / HTTP/1.1" 200 -
::ffff:192.168.43.1 - - [11/Dec/2026 13:40:53] "GET /script.js HTTP/1.1" 304 -
::ffff:192.168.43.1 - - [11/Dec/2026 13:40:58] "GET / HTTP/1.1" 304 -

 

## Network tab

| Name | Status | Type |

|---|---|---|
|index.html|200|document|
|scrip.js|304| script|
Remote Address shown: ::ffff:192.168.43.1(my phone's IP)