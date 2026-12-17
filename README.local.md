## Week 3reflection

Campus Stationery
1.Orders can still be continued when the username is blank.Because it was hard for him to think that a username could be empty,in most cases,users would directly enter their own names instead of leaving them blank.
2.Because it can be compared with the final actual result,making it easier for you to see where the program went wrong.
3.I added the need for accurate location tracking to her. This way, the food delivery service can reach her exact location.





## Week 4 reflection

1. The hardest part was setting up the form elements and ensuring the IDs perfectly matched the requirements, especially the pickup time dropdown. I found my mistake by using the Browser DevTools and searching for specific IDs with Ctrl+F, which showed zero matches when my spelling was wrong. I fixed it by carefully checking the HTML and renaming the IDs and `for` attributes to match the lab instructions exactly.

2. My page closely follows the wireframe for the overall layout, including the main product grid at the top and the order form at the bottom. However, I made a slight change by using semantic `<article>` tags for each product card instead of standard `<div>`s to make the HTML structure more organized and accessible.

3. Class and ID names must be typed exactly as specified because CSS and JavaScript rely on these exact string matches to find and manipulate HTML elements. If there is a typo, the CSS styling won't apply, and future JavaScript functions won't be able to interact with the page elements. Exact naming also prevents bugs when multiple developers work on the same code.



## Week 5 reflection

1.  The media query made the biggest difference because it allowed the webpage to be responsive. By using `@media (min-width: 768px)`, the layout automatically changes from a single column on a phone to a two-column layout with the order box on the right for laptops.

2.  DevTools visually showed me the box model (margin, border, padding, content) for each element. It also revealed which CSS rules were being overridden by others (crossed out with a line), which was impossible to see just by reading the code.

3.  I experimented with changing the `var(--teal)` color to `crimson` in the DevTools Styles panel to test the live preview. I decided to keep the original teal color because it has better contrast, but I learned how to test changes instantly without touching my code.

## Week 6 reflection

1. In my own words, what happens between clicking Add and the total changing?
   When I click the "Add" button, an event listener detects the click and triggers a JavaScript function. That function reads the price of the selected item, adds it to a running total variable, and then updates the HTML text on the screen to display the new total.
2. Describe one bug I hit (or made on purpose), the clue I saw, and the fix.
   Bug: My total was joining numbers together like text (e.g., adding 5 and 10 resulted in "510" instead of 15). 
   Clue: I noticed the total just kept getting longer instead of adding up, which means JavaScript was treating my numbers as strings. 
   Fix: I used parseFloat() or Number() to convert the input values into actual numbers before doing the math.
3. Why did we put the Clear steps in a named function?
   We put the clear steps into a named function (like clearOrder()) so that the code is reusable. Instead of writing the reset logic multiple times, we can just call this single function whenever we need to reset the screen—like when the user clicks a "Clear" button or automatically after a successful checkout. This keeps our code clean and follows the "Don't Repeat Yourself" (DRY) principle.

## Week 7 reflection

1.In the red box, the browser ran the JavaScript and popped up an alert, while the green box just showed the tags as plain text. This happened because innerHTML parses the input as HTML, so the broken img triggered its onerror handler. textContent never parses tags, so it is safe.
2.Everything in the browser can be changed or skipped by the user — they can delete maxlength in DevTools, remove required, or send a request straight to the server without using the form at all. So the browser checks only help honest users, and the server must re-check the same rules itself before saving anything. The server is the real security boundary.

## Week 8 reflection

1. Describe what happens, step by step, when your phone opens your laptop's IP address and :8000.
   The phone sends a request to that IP address on port 8000, and the Wi-Fi router delivers it to your laptop on the same network. The Python server running there (python -m http.server 8000) receives the request and sends back index.html. The browser then reads the page, asks for style.css and script.js, gets those files too, and the page appears with its styles and working buttons.
2. Why does http://localhost:8000 work on your laptop but not on your phone?
   localhost always means "this same device", so on the laptop it points to the computer running the server, but on the phone it points to the phone itself, where no server is running. To reach the server from the phone you have to use the laptop's real LAN IP address (for example 192.168.1.23:8000), and both devices must be on the same Wi-Fi network.

## Week 9 reflection

1. List, in order, what happens between typing https://gitee.com and seeing the page.
   DNS resolves the domain to an IP, then TCP connects to port 443 and completes a TLS handshake. The browser sends an encrypted GET request, gets the HTML, fetches CSS/JS/images, and renders the page.

2. Why did ping take only a few ms for your phone but much longer for gitee.com?
   The phone is on the same local hotspot with almost no distance or hops. Gitee is far away across many internet routers, adding much more latency.

3. Why POST is not enough to protect a password, and what is.
   POST only hides the password from the URL; over plain HTTP, the request body is still readable text. HTTPS is needed because TLS encrypts the whole request and verifies the server.

## Week 10 reflection

1. When you switched off the Python rule, Python was still running. Why could your phone not reach the shop, while localhost still worked?
When I switched off the Python rule, the firewall blocked incoming connections from the network, so my phone's request never reached Python. localhost still worked because traffic from my own laptop stays on the laptop and never goes out on the network. So the firewall doesn't check it.

2. Explain least privilege using any example.
Least privilege means giving a person or program only the access it needs to do its job. For example, I allowed my Python server only on my trusted home Wi-Fi, not on public networks, so strangers can't reach it. On a public network, a server I forgot to stop stays unreachable.

3. Why is deleting a pushed password not enough, and what should you do instead?
Deleting the file in a later commit doesn't remove it from the Git history, so anyone can still find the password in the old commit. Automated tools also scan public repositories for secrets, and my repo is public. I should change the password (or revoke the key) immediately, add .gitignore, and remove the secret from the history with git filter-repo or a fresh repository.