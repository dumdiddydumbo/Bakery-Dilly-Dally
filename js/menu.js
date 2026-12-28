/* THE MENU: change names, prices and descriptions here. Prices copied from the Instagram menu of 16 December 2026.
   To hide an item, delete its line. Photos live in the images folder. */
const MENU = {
  signature: [
    { id:"og", name:"The O.G", about:"Crisp bottom and airy interior.", photo:"og-salt-bread.webp", boxes:{4:12, 6:15} },
    { id:"sausage", name:"Octopus sausage", about:"Drizzled in ketchup and mayonnaise.", photo:"sausage.webp", boxes:{4:15, 6:18} },
    { id:"floss", name:"Scallion pork floss", about:"Fluffy, sweet-savoury shredded pork with aromatic green onion.", photo:"scallion-pork-floss.webp", boxes:{4:15, 6:18} }
  ],
  festive: [
    { id:"redbean", name:"Red bean and butter", photo:"red-bean-butter.jpg", boxes:{4:15, 6:18} },
    { id:"choc", name:"Chocolate coffee bun", photo:"chocolate-coffee-bun.jpg", boxes:{4:15, 6:18} },
    { id:"ube", name:"Ube halaya mochi", photo:"ube-halaya-mochi.jpg", boxes:{4:15, 6:18} },
    { id:"cheddar", name:"Red cheddar and ham", photo:"red-cheddar-ham.jpg", boxes:{4:15, 6:18} },
    { id:"garlic", name:"Mozz Korean garlic bun", photo:"mozz-korean-garlic.jpg", boxes:{4:15, 6:18} }
  ],
  tteok: [
    { id:"t-vanilla", name:"O.G vanilla", boxes:{6:8} },
    { id:"t-choc", name:"Chocolate chips", boxes:{6:10} },
    { id:"t-banana", name:"Banana bread", boxes:{6:10} },
    { id:"t-pandan", name:"Pandan", boxes:{6:10} }
  ]
};
