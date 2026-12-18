# Harry Potter Character Directory

WDD335 – Final Project  
Chase Kiser | Laurus College

## Project Overview

The Harry Potter Character Directory is a responsive web application
built using Next.js, React, Tailwind CSS, and Axios. The application
retrieves live character information from the Harry Potter API and
displays it through reusable character cards.

## Design Process

During Week 4, I reviewed the Harry Potter API to determine which
character properties would provide the most useful information
to users. I created a low-fidelity wireframe in Figma using character
images, names, houses, genders, and species.

I then developed a high-fidelity prototype using a dark navy
background, gold accents, and house-specific colors. I selected
Cinzel for headings to complement the Harry Potter theme and
Inter for supporting information to maintain readability.

Figma Auto Layout and reusable components helped establish
consistent spacing, sizing, and alignment. I also created interactive
component variants to demonstrate hover effects.

## Front-End Development

During Week 5, I translated my Figma prototype into a functional
Next.js application using the App Router and Tailwind CSS.

The application uses reusable React components to separate
the layout, character presentation, and data management.

- Header.jsx – Application branding
- Footer.jsx – Footer and copyright information
- Card.jsx – Individual character presentation
- CardList.jsx – API requests, filtering, search, and pagination
- page.js – Main character directory page
- layout.js – Shared application structure and fonts

## API Integration

Axios retrieves character information from the live Harry Potter API.

https://hp-api.onrender.com/api/characters

The CardList component uses React's useEffect hook to retrieve
the data and useState to manage character information, loading
states, filters, and pagination.

The filter() method narrows the results based on user selections.
The slice() method controls pagination, and map() renders a
reusable Card component for each character on the current page.

## Features

- Live API data using Axios
- Reusable React components
- Responsive Tailwind CSS grid
- Character name search
- Hogwarts house filtering
- Gender filtering
- Optional image-only filtering
- Pagination with 12 characters per page
- Color-coded Hogwarts houses
- Animated hover effects
- Loading and error handling
- Missing image placeholders

## Development Challenges

One challenge was handling the large number of characters returned
by the API. Many characters also lacked portrait images, which
created a lengthy directory with repeated placeholders.

I addressed this by implementing pagination and an optional
image-only filter. This improved navigation while preserving access
to the complete character dataset.

Another challenge was maintaining the visual consistency of my
Figma prototype across different screen sizes. Tailwind's responsive
grid classes allowed the layout to adjust from three columns on
desktop to two on tablets and one on mobile devices.

## Technologies

- Next.js
- React
- JavaScript
- Tailwind CSS
- Axios
- Figma
- GitHub
- Vercel

## Local Installation

    git clone https://github.com/cklaurus/harry-potter-cards.git
    cd harry-potter-cards
    npm install
    npm run dev

Open http://localhost:3000 in your browser.

## Deployment

The project uses GitHub for version control and Vercel for
deployment. Updates pushed to the main branch trigger a new
production deployment through Vercel.

## Project Links

- [Live Website](https://harry-potter-cards-one.vercel.app/)
- [GitHub Repository](https://github.com/cklaurus/harry-potter-cards)
- [Figma Design](https://www.figma.com/design/T3gajmClGoi7I9hfILRCUD/WDD335?node-id=3-32)
- [Interactive Prototype](https://www.figma.com/proto/T3gajmClGoi7I9hfILRCUD/WDD335?node-id=3-33&p=f)
- [Harry Potter API](https://hp-api.onrender.com/)

## Author

Chase Kiser  
WDD335 – Laurus College