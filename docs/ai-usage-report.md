# AI Usage Report

## Tools Used & Use Cases

I used GitHub Copilot while working on Assignment 4. The exported Copilot conversation used the **GPT-6 Luna** model.

I mainly used Copilot for:

- Implementing a typewriter effect for the About Me text
- Adding a blinking cursor that disappears when the animation finishes
- Preserving the existing text formatting

I asked Copilot to apply the typewriter effect only to the About Me text while keeping the rest of the website unchanged.

## Benefits & Challenges

GitHub Copilot helped me implement the typewriter effect while keeping the existing portfolio design simple and organized.

One challenge was that the animation initially did not appear on Firefox after deploying the website, although it worked on other browsers. The animation later worked on Firefox without further code changes.

Another challenge was the slight decrease in Lighthouse performance scores after adding the typewriter effect. However, the website still achieved performance scores of 92 on mobile and 96 on desktop.

## Learning Outcomes

The implementation introduced me to:

- Using `setTimeout()` to display text character by character
- Using `document.createTreeWalker()` to access text nodes while preserving HTML formatting
- Using CSS animations to create a blinking cursor
- Using `window.matchMedia()` to respect reduced-motion preferences
- Testing animations across different browsers

## Responsible Use & Modifications

I directed Copilot's work through a specific request to implement a typewriter effect only for the About Me text.

I requested a reasonable typing speed, a blinking cursor that disappears when the animation finishes, and compatibility with mobile and desktop browsers.

I reviewed the generated code and tested the animation on the deployed website across different browsers. I also performed Lighthouse testing to check the website's performance after adding the animation.

Where the generated code met my needs, I did not change it only for the sake of changing it.

## Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|---|---|---|---|---|---|
| C01 | GitHub Copilot (GPT-6 Luna) | 27-11-2026 | Implementing a typewriter effect for the About Me text with a blinking cursor, preserved HTML formatting, and reduced-motion support. | `index.html`, `css/styles.css`, `js/script.js` | I requested that the animation apply only to the About Me text while keeping the rest of the website unchanged. I reviewed the generated code, tested the animation across browsers, and ran Lighthouse to check performance. |

## Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Raghid Muri  
**Student ID:** 202342390  
**Date:** 28-11-2026

## AI-Assisted Commits

- `bb6065c` - Implemented a TypeWriter effect to About me — GitHub Copilot (GPT-6 Luna)

I recorded the Copilot conversation as **C01** and included an `Assisted-by` attribution in the commit message.
