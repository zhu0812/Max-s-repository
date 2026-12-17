# Campus Stationery
## Week 3 Review

1. Which type of vulnerability is the hardest to discover, and why?

The hardest to discover are "workflow gap" vulnerabilities, such as when a user adds an item to the cart but the page doesn't clearly indicate what to do next. Individual functions appear to work correctly, and the issue only surfaces when going through the complete user workflow. Additionally, edge cases—like submitting empty input fields or entering 0/negative quantities—are often missed because they don't occur during normal operation.

2. Why is it important to define expected outcomes before testing?

Defining expected outcomes beforehand helps avoid confirmation bias (the tendency to accept what you see as correct). If you observe the actual result first and then judge it, you might unconsciously accept a bug as normal behavior. By specifying expectations in advance, testing becomes an objective comparison, making inconsistencies immediately apparent and easier for others to reproduce and verify.

3. Which "crazy" idea did you choose for Chen Pin, and why?

I chose the "Self-service Print Reservation" idea. Since Chen Pin runs a stationery shop, students frequently need to print course materials, but the shop has a limited number of printers, leading to queues during peak hours. Allowing users to upload files and reserve a print time in advance enables them to simply pick up their documents upon arrival. This saves waiting time and effectively integrates the printing service with online orders.

## Week 4 Reflection

1. Which part of the page was the most difficult to write? How did you find and fix the errors?

The form section was the most difficult to write, especially ensuring that the `for` attribute of the `<label>` exactly matched the `id` of the `<input>`. I noticed that clicking the label didn't move the cursor into the input field. I used DevTools to inspect the elements, found a spelling mismatch, and fixed it.

2. Why is it important to use semantic tags (such as header, main, footer, nav)?

Semantic tags make the code structure clearer. They not only make the code easier for us to read and maintain, but also help assistive technologies like screen readers better understand the page content, which improves web accessibility.

3. Why must some class names and ID names be typed exactly as instructed in the lab?

Because the subsequent CSS styles and JavaScript interactions (like in Lab 6 and Lab 7) will directly use these specific IDs and class names to find and manipulate the elements. If the names don't match, the scripts won't be able to find the targets, causing the features to fail.

## Week 5 reflection

1. Which CSS idea (box model, flexbox or media query) made the biggest difference, and why?

Media queries made the biggest difference because they allowed the product grid to adapt seamlessly to different screen sizes. By adjusting the number of columns based on the viewport width, the layout became fully responsive and user-friendly on mobile devices.

2. What did DevTools show me that I couldn't see in my code?

While inspecting the Network panel, DevTools revealed that my `script.js` file was loading with a size of 0 bytes and no 200 status. This was a crucial detail I couldn't see just by reading the code in VS Code, and it immediately explained why the "Add" button had no click events attached to it.

3. One change I tried in DevTools and kept.

I used the Elements panel to temporarily move the `<script>` tag from the `<head>` section to just before the closing `</body>` tag. Once I confirmed this fixed the issue by ensuring the DOM loaded before the JavaScript executed, I applied the exact same change to my `index.html` file in VS Code.

## Week 6 Reflection

**1. In my own words, what happens between clicking Add and the total changing?**

When I click an Add button, the click event fires and my listener runs the addItem function. That function reads the item name and price from the button's data attributes, converts the price into a number, then creates a new li element and adds it to the order list so it appears on the page. Finally it adds that price to the total variable and updates the total text on screen.

**2. Describe one bug you hit (or made on purpose), the clue I saw, and the fix.**

My Clear order button did nothing when I clicked it, and the page seemed to reload every time. The clue was that the whole page flashed and the order disappeared instantly, which made me think a form was being submitted. I found the button was missing type="button", so the browser treated it as a submit button, and adding type="button" fixed it.

**3. Why did we put the Clear steps in a named function?**

Putting the steps in a function called clearOrder means I can reuse them without writing the same code twice. In Lab 7 I will need to clear the order after a successful form submission, so I can simply call clearOrder() there. It also makes the code easier to read, because the function name explains what that block of code does.

## Week 7 reflection

1. What happened in the red box with the img onerror input, and why?

In the red box, the browser ran the JavaScript and popped up an alert, while the green box just showed the tags as plain text. This happened because innerHTML parses the input as HTML, so the broken img triggered its onerror handler. textContent never parses tags, so it is safe.

2. Why do real websites check input again on the server?

Anyone can open DevTools and delete maxlength or required, or turn off JavaScript, so browser checks only stop honest mistakes. An attacker can also send data straight to the server without using the page at all. That is why real systems validate everything again on the server, which users cannot tamper with.

## Week 8 reflection

1. Describe what happens, step by step, when your phone opens your laptop's IP address and :8000.
The phone sends a request to that IP address on port 8000, and the Wi-Fi router delivers it to your laptop on the same network. The Python server running there (python -m http.server 8000) receives the request and sends back index.html. The browser then reads the page, asks for style.css and script.js, gets those files too, and the page appears with its styles and working buttons.
2. Why does http://localhost:8000 work on your laptop but not on your phone?
localhost always means "this same device", so on the laptop it points to the computer running the server, but on the phone it points to the phone itself, where no server is running. To reach the server from the phone you have to use the laptop's real LAN IP address (for example 192.168.1.23:8000), and both devices must be on the same Wi-Fi network.