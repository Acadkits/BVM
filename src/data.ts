import type { Category, MenuItem } from './types';

export const CATEGORIES: Category[] = ['Misal Pav', 'Vada Pav', 'Chaat', 'Sandwiches', 'Beverages'];

const IMG = {
  misal1: 'https://images.pexels.com/photos/17223837/pexels-photo-17223837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  misal2: 'https://images.pexels.com/photos/17223828/pexels-photo-17223828.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  misal3: 'https://images.pexels.com/photos/17223835/pexels-photo-17223835.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  misal4: 'https://images.pexels.com/photos/17223836/pexels-photo-17223836.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vada1: 'https://images.pexels.com/photos/34682732/pexels-photo-34682732.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vada2: 'https://images.pexels.com/photos/17433353/pexels-photo-17433353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vada3: 'https://images.pexels.com/photos/17433337/pexels-photo-17433337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vada4: 'https://images.pexels.com/photos/17433352/pexels-photo-17433352.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chaat1: 'https://images.pexels.com/photos/34270741/pexels-photo-34270741.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chaat2: 'https://images.pexels.com/photos/32894826/pexels-photo-32894826.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chaat3: 'https://images.pexels.com/photos/12427783/pexels-photo-12427783.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chaat4: 'https://images.pexels.com/photos/34356404/pexels-photo-34356404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sand1: 'https://images.pexels.com/photos/37395121/pexels-photo-37395121.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sand2: 'https://images.pexels.com/photos/15110224/pexels-photo-15110224.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sand3: 'https://images.pexels.com/photos/25946547/pexels-photo-25946547.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sand4: 'https://images.pexels.com/photos/13995302/pexels-photo-13995302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chai1: 'https://images.pexels.com/photos/34324342/pexels-photo-34324342.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chai2: 'https://images.pexels.com/photos/37186989/pexels-photo-37186989.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chai3: 'https://images.pexels.com/photos/29650995/pexels-photo-29650995.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chai4: 'https://images.pexels.com/photos/2697931/pexels-photo-2697931.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const SHOP = {
  name: 'BVM',
  fullName: 'BVM - Bombay Misal and Vadapav',
  phone: '+919099066396',
  phoneDisplay: '+91 90990 66396',
  whatsapp: '919099066396',
  address: 'Shop No. 10, Satyamev Seren, Sarkhej-Gandhinagar Hwy, opp. Lambda Laboratory, Gota, Ahmedabad, Gujarat 382481',
  hours: 'Open daily until 9:30 PM',
  closeHour: 21.5,
};

export function seedMenu(): MenuItem[] {
  return [
    { id: 'm1', name: 'Bombay Misal Pav', description: 'Classic Kolhapuri-style misal with tarri, farsan, pav on the side', price: 79, category: 'Misal Pav', image: IMG.misal1, veg: true, hidden: false, soldOut: false },
    { id: 'm2', name: 'Dahi Misal Pav', description: 'Cool dahi over spicy misal, topped with sev and coriander', price: 89, category: 'Misal Pav', image: IMG.misal2, veg: true, hidden: false, soldOut: false },
    { id: 'm3', name: 'Cheese Misal Pav', description: 'Loaded with grated cheese, buttery pav and thick tarri', price: 109, category: 'Misal Pav', image: IMG.misal3, veg: true, hidden: false, soldOut: false },
    { id: 'm4', name: 'Special Kanda Misal', description: 'Onion-topped misal with extra farsan and lemon', price: 99, category: 'Misal Pav', image: IMG.misal4, veg: true, hidden: false, soldOut: false },

    { id: 'v1', name: 'Vada Pav', description: 'The original Bombay classic with dry garlic chutney', price: 25, category: 'Vada Pav', image: IMG.vada1, veg: true, hidden: false, soldOut: false },
    { id: 'v2', name: 'Cheese Vada Pav', description: 'Melting cheese stuffing inside a crisp vada', price: 45, category: 'Vada Pav', image: IMG.vada2, veg: true, hidden: false, soldOut: false },
    { id: 'v3', name: 'Schezwan Vada Pav', description: 'Fiery schezwan chutney with fried chilli', price: 40, category: 'Vada Pav', image: IMG.vada3, veg: true, hidden: false, soldOut: false },
    { id: 'v4', name: 'Butter Vada Pav', description: 'Griddled in Amul butter, Bombay street style', price: 35, category: 'Vada Pav', image: IMG.vada4, veg: true, hidden: false, soldOut: false },

    { id: 'c1', name: 'Sev Puri', description: 'Crisp puris loaded with potato, chutneys and thick sev', price: 60, category: 'Chaat', image: IMG.chaat1, veg: true, hidden: false, soldOut: false },
    { id: 'c2', name: 'Dahi Puri', description: 'Six dahi puris with sweet curd and chutneys', price: 70, category: 'Chaat', image: IMG.chaat2, veg: true, hidden: false, soldOut: false },
    { id: 'c3', name: 'Pani Puri', description: 'Eight puris with spicy pani and masala aloo', price: 40, category: 'Chaat', image: IMG.chaat3, veg: true, hidden: false, soldOut: false },
    { id: 'c4', name: 'Samosa Chaat', description: 'Crushed samosas, chole, dahi, sev and chutneys', price: 80, category: 'Chaat', image: IMG.chaat4, veg: true, hidden: false, soldOut: false },

    { id: 's1', name: 'Veg Grilled Sandwich', description: 'Triple-layer toast with mint chutney and veggies', price: 70, category: 'Sandwiches', image: IMG.sand1, veg: true, hidden: false, soldOut: false },
    { id: 's2', name: 'Cheese Chutney Sandwich', description: 'Bombay style with green chutney and cheese slices', price: 90, category: 'Sandwiches', image: IMG.sand2, veg: true, hidden: false, soldOut: false },
    { id: 's3', name: 'Masala Toast Sandwich', description: 'Spiced potato filling, grilled golden and buttery', price: 60, category: 'Sandwiches', image: IMG.sand3, veg: true, hidden: false, soldOut: false },
    { id: 's4', name: 'Chocolate Sandwich', description: 'Kids favourite - chocolate and roasted nuts, grilled', price: 80, category: 'Sandwiches', image: IMG.sand4, veg: true, hidden: false, soldOut: false },

    { id: 'b1', name: 'Masala Chai', description: 'Kadak Bombay cutting chai with ginger and cardamom', price: 20, category: 'Beverages', image: IMG.chai1, veg: true, hidden: false, soldOut: false },
    { id: 'b2', name: 'Chaas (Buttermilk)', description: 'Chilled masala chaas with roasted jeera', price: 25, category: 'Beverages', image: IMG.chai2, veg: true, hidden: false, soldOut: false },
    { id: 'b3', name: 'Lemon Iced Tea', description: 'Fresh lemon iced tea, lightly sweetened', price: 40, category: 'Beverages', image: IMG.chai3, veg: true, hidden: false, soldOut: false },
    { id: 'b4', name: 'Cold Coffee', description: 'Frothy cold coffee with a scoop of ice cream', price: 60, category: 'Beverages', image: IMG.chai4, veg: true, hidden: false, soldOut: false },
  ];
}
