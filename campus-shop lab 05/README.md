
## Week 3reflection

Campus Stationery
1.Orders can still be continued when the username is blank.Because it was hard for him to think that a username could be empty,in most cases,users would directly enter their own names instead of leaving them blank.
2.Because it can be compared with the final actual result,making it easier for you to see where the program went wrong.
3.I added the need for accurate location tracking to her. This way, the food delivery service can reach her exact location.





## Week 4 reflection

1.
The hardest part was setting up the form elements and ensuring the IDs perfectly matched the requirements, especially the pickup time dropdown. I found my mistake by using the Browser DevTools and searching for specific IDs with Ctrl+F, which showed zero matches when my spelling was wrong. I fixed it by carefully checking the HTML and renaming the IDs and `for` attributes to match the lab instructions exactly.

2. 
My page closely follows the wireframe for the overall layout, including the main product grid at the top and the order form at the bottom. However, I made a slight change by using semantic `<article>` tags for each product card instead of standard `<div>`s to make the HTML structure more organized and accessible.

3. 
Class and ID names must be typed exactly as specified because CSS and JavaScript rely on these exact string matches to find and manipulate HTML elements. If there is a typo, the CSS styling won't apply, and future JavaScript functions won't be able to interact with the page elements. Exact naming also prevents bugs when multiple developers work on the same code.



## Week 5 reflection

1. 
   The media query made the biggest difference because it allowed the webpage to be responsive. By using `@media (min-width: 768px)`, the layout automatically changes from a single column on a phone to a two-column layout with the order box on the right for laptops.

2. 
   DevTools visually showed me the box model (margin, border, padding, content) for each element. It also revealed which CSS rules were being overridden by others (crossed out with a line), which was impossible to see just by reading the code.

3. 
   I experimented with changing the `var(--teal)` color to `crimson` in the DevTools Styles panel to test the live preview. I decided to keep the original teal color because it has better contrast, but I learned how to test changes instantly without touching my code.