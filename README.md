# Product list with cart

## Table of contents

- [Overview](#overview)
- [The challenge](#the-challenge)
- [Screenshot](#screenshot)
- [Link](#Link)
- [Links](#links)
- [My process](#my-process)
- [Built with](#built-with)
- [What I learned](#what-i-learned)
- [Continued development](#continued-development)

## Overview

A small, beginner-friendly React app demonstrating a product list with a shopping cart built using React and Tailwind CSS. The project shows common e‑commerce UI patterns: product listing, add-to-cart behavior (with quantity handling), updating/removing items, and cart subtotal calculation — implemented with clean, componentized React code and utility-first styling.

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](/public/assets/images/desktop.jpg)

### Link

https://product-list-with-cart-three-navy.vercel.app/

## My process

1. Project Setup

I began by creating a fresh React project, using Vite for speed.

- Installed Node dependencies
- Set up TailwindCSS (imported base, components, utilities)
- Configured Tailwind to scan your src directory

Why:
This gives me a fast development environment with utility-first styling built in from the start.

2. Organising Your File Structure.
   This makes your project modular, easy to expand, and easier to debug.

3. Adding Product Data and Building the Product List UI

- I created a products.js file and imported product data.
- Loped through the products
- Show images, name, price, button etc

What i focused on:

- Responsive grid using Tailwind
- Clean card layout
- “Add to Cart” button logic passed from parent

4. Implementing Cart State: This is the core of the app.

- Lifted cart state to a parent component like Product.jsx
- Stored cart as an array of items.

Created functions:

- addToCart()
- removeFromCart()
- cartIncrease()
- cartDecrease()

5. Updating Cart Automatically

When a user clicks “Add to Cart”:

I built logic to:

- Check if the item already exists
- Increase quantity instead of creating duplicates
- Update the total number of items

This gives users a “real ecommerce” experience with live quantity tracking.

6. Building the Cart UI

Features i implemented:

- Increase/decrease quantity
- Remove items
- Display product image/title/price
- Subtotal calculation

7. Adding Tailwind Styling

I used Tailwind to make everything modern and clean:

- Grid layouts
- Flex containers
- Spacing utilities
- Buttons
- borders, rounding

Tailwind gave me:

- Fast styling
- Responsive layouts
- Consistent design

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- React - JS library
- Tailwind CSS (v3+)
- Vite for speed

### What I learned

1. Mapping and Displaying Dynamic Data
   By loading product data and rendering it with .map(), i learned how to:

- Display lists in React
- Pass data through props
- Build dynamic UI from arrays

2. Managing Application State
   I learned how to manage cart data using useState at a global level.
   This taught me:

- Lifting state up
- Sharing state across multiple components
- Updating state immutably
- Creating reusable handler functions

3. Implementing Real E-commerce Cart Logic
   I built real cart behaviors:

- Add product
- Increase quantity instead of duplicating
- Remove product
- Decrease quantity
- Calculate subtotal
  These patterns are used in actual production e-commerce systems, so this project gave me practical experience.

4. Understanding One-Way Data Flow
   I experienced how React flows data:

- Parent → Child (props)
- Child → Parent (callbacks)
  This helped you understand how UI updates depend on predictable state changes.

5. Writing Reusable Components

- Isolate UI pieces
- Handle logic inside components
- Re-use components in different parts of the app
  This is how real-world React apps stay scalable.

6. Styling With TailwindCSS
   learned how to use Tailwind utility classes to:

- Build responsive layouts
- Create clean UI without writing custom CSS files
- Use spacing, flexbox, grid, shadows, borders
  This improved my speed and consistency when styling.

In Short — I Learned How to Build a Real Mini E-Commerce System.

### Continued development

This project lays the foundation for a functional e-commerce interface, but there are several areas I plan to improve as I continue developing my skills:

1. Building a proper e-commerce.

2. Advanced State Management.
   This will help the app scale better as the number of components grows.

3. Persisting Cart Data

4. API Integration
