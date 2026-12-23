// Main configuration for Launchpad — Erhun Luxury Empire
// Edit text, links, icons, or button colors here without touching the rest of the code.

const APP_CONFIG = {
  storeName: "Erhun Luxury Empire",
  subtitle: "Quick Management Panel",
  footerHelpText: "Lost? Close the tab and reopen this panel.",

  // Each button accepts a clean SVG icon or a simple emoji (e.g. "📦").
  // accentColor sets the button's action color (green for orders, blue for stock, orange for shipping, etc.).
  buttons: [
    {
      title: "Pending Orders",
      description: "Deliveries ready to prepare in Odoo",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      url: "https://elem-prod.odoo.com/odoo/inventory/delivery-orders",
      openInNewTab: true,
      accentColor: "#008751", // Green: orders
	  target: "erhun-odoo"
    },
    {
      title: "Update Stock",
      description: "Physical inventory in Odoo",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/></svg>',
      url: "https://elem-prod.odoo.com/odoo/physical-inventory",
      openInNewTab: true,
      accentColor: "#2563eb", // Blue: inventory & stock
	  target: "erhun-odoo"
    },
    {
      title: "Product Catalog",
      description: "View or edit products in Odoo",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42Z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
      url: "https://elem-prod.odoo.com/odoo/products",
      openInNewTab: true,
      accentColor: "#7a4495", // Amethyst: product catalog
	  target: "erhun-odoo"
    },
    {
      title: "Sales & Reports",
      description: "Sales overview in Odoo",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
      url: "https://elem-prod.odoo.com/odoo/sales/reporting",
      openInNewTab: true,
      accentColor: "#a16207", // Gold: sales & revenue
	  target: "erhun-odoo"
    }
  ]
};
