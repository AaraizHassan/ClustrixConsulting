// EDIT-HERE: Navigation Configuration
// Define navigation menu items

export const navigationLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Industries",
    href: "/industries",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export type NavigationLink = (typeof navigationLinks)[0];
