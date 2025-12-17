const Menu = () => {
  const handleOrder = (item) => {
    const message = `Hi! I'd like to order: ${item.name}${item.size ? ` (${item.size})` : ''} - Rs. ${item.price}`;
    const whatsappUrl = `https://wa.me/923390336786?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const pizzas = [
    { id: 1, name: 'Margherita Pizza', size: 'Small', price: 650, description: 'Classic tomato sauce, mozzarella, and fresh basil', image: '🍕' },
    { id: 2, name: 'Margherita Pizza', size: 'Medium', price: 850, description: 'Classic tomato sauce, mozzarella, and fresh basil', image: '🍕' },
    { id: 3, name: 'Margherita Pizza', size: 'Large', price: 1100, description: 'Classic tomato sauce, mozzarella, and fresh basil', image: '🍕' },
    { id: 4, name: 'Pepperoni Pizza', size: 'Small', price: 750, description: 'Spicy pepperoni, mozzarella, and tomato sauce', image: '🍕' },
    { id: 5, name: 'Pepperoni Pizza', size: 'Medium', price: 1050, description: 'Spicy pepperoni, mozzarella, and tomato sauce', image: '🍕' },
    { id: 6, name: 'Pepperoni Pizza', size: 'Large', price: 1350, description: 'Spicy pepperoni, mozzarella, and tomato sauce', image: '🍕' },
    { id: 7, name: 'BBQ Chicken Pizza', size: 'Small', price: 850, description: 'Grilled chicken, BBQ sauce, onions, and mozzarella', image: '🍕' },
    { id: 8, name: 'BBQ Chicken Pizza', size: 'Medium', price: 1200, description: 'Grilled chicken, BBQ sauce, onions, and mozzarella', image: '🍕' },
    { id: 9, name: 'BBQ Chicken Pizza', size: 'Large', price: 1550, description: 'Grilled chicken, BBQ sauce, onions, and mozzarella', image: '🍕' },
    { id: 10, name: 'Supreme Pizza', size: 'Small', price: 950, description: 'Pepperoni, sausage, peppers, onions, and mushrooms', image: '🍕' },
    { id: 11, name: 'Supreme Pizza', size: 'Medium', price: 1350, description: 'Pepperoni, sausage, peppers, onions, and mushrooms', image: '🍕' },
    { id: 12, name: 'Supreme Pizza', size: 'Large', price: 1700, description: 'Pepperoni, sausage, peppers, onions, and mushrooms', image: '🍕' },
    { id: 13, name: 'Hawaiian Pizza', size: 'Small', price: 800, description: 'Ham, pineapple, and mozzarella', image: '🍕' },
    { id: 14, name: 'Hawaiian Pizza', size: 'Medium', price: 1100, description: 'Ham, pineapple, and mozzarella', image: '🍕' },
    { id: 15, name: 'Hawaiian Pizza', size: 'Large', price: 1450, description: 'Ham, pineapple, and mozzarella', image: '🍕' },
    { id: 16, name: 'Vegetarian Pizza', size: 'Small', price: 700, description: 'Fresh vegetables, mozzarella, and tomato sauce', image: '🍕' },
    { id: 17, name: 'Vegetarian Pizza', size: 'Medium', price: 950, description: 'Fresh vegetables, mozzarella, and tomato sauce', image: '🍕' },
    { id: 18, name: 'Vegetarian Pizza', size: 'Large', price: 1250, description: 'Fresh vegetables, mozzarella, and tomato sauce', image: '🍕' },
  ];

  const burgers = [
    { id: 1, name: 'Chicken Burger', price: 350, description: 'Crispy chicken patty with fresh veggies and special sauce', image: '🍔' },
    { id: 2, name: 'Zinger Burger', price: 450, description: 'Spicy zinger fillet with special sauce and fresh lettuce', image: '🍔' },
    { id: 3, name: 'Beef Burger', price: 400, description: 'Juicy beef patty with cheese, onions, and pickles', image: '🍔' },
    { id: 4, name: 'Chicken Cheese Burger', price: 400, description: 'Chicken patty with melted cheese and veggies', image: '🍔' },
    { id: 5, name: 'Double Zinger Burger', price: 650, description: 'Double zinger fillets with double cheese', image: '🍔' },
    { id: 6, name: 'Fish Burger', price: 450, description: 'Crispy fish fillet with tartar sauce', image: '🍔' },
  ];

  const shawarmaRolls = [
    { id: 1, name: 'Chicken Shawarma', price: 400, description: 'Tender chicken with garlic sauce, pickles, and fries', image: '🌯' },
    { id: 2, name: 'Beef Shawarma', price: 450, description: 'Spiced beef with tahini sauce and fresh vegetables', image: '🌯' },
    { id: 3, name: 'Chicken Roll', price: 300, description: 'Spiced chicken wrapped in soft paratha', image: '🌯' },
    { id: 4, name: 'Beef Roll', price: 350, description: 'Seasoned beef wrapped in paratha with sauce', image: '🌯' },
    { id: 5, name: 'Zinger Roll', price: 400, description: 'Spicy zinger fillet wrapped in paratha', image: '🌯' },
    { id: 6, name: 'Club Shawarma', price: 500, description: 'Premium shawarma with extra fillings', image: '🌯' },
  ];

  const friesSides = [
    { id: 1, name: 'French Fries (Regular)', price: 200, description: 'Golden crispy fries', image: '🍟' },
    { id: 2, name: 'French Fries (Large)', price: 300, description: 'Large portion of golden crispy fries', image: '🍟' },
    { id: 3, name: 'Chicken Wings (6pcs)', price: 550, description: 'Crispy fried wings with your choice of sauce', image: '🍗' },
    { id: 4, name: 'Chicken Wings (12pcs)', price: 1000, description: 'Double portion of crispy wings', image: '🍗' },
    { id: 5, name: 'Chicken Nuggets (6pcs)', price: 400, description: 'Crispy nuggets with dipping sauce', image: '🍗' },
    { id: 6, name: 'Chicken Nuggets (12pcs)', price: 750, description: 'Double portion of crispy nuggets', image: '🍗' },
    { id: 7, name: 'Onion Rings', price: 250, description: 'Crispy golden onion rings', image: '🧅' },
    { id: 8, name: 'Mozzarella Sticks (6pcs)', price: 450, description: 'Cheesy mozzarella sticks with marinara sauce', image: '🧀' },
  ];

  const drinks = [
    { id: 1, name: 'Pepsi (Can)', price: 100, description: '330ml can', image: '🥤' },
    { id: 2, name: 'Pepsi (1.5L)', price: 200, description: '1.5 liter bottle', image: '🥤' },
    { id: 3, name: '7Up (Can)', price: 100, description: '330ml can', image: '🥤' },
    { id: 4, name: '7Up (1.5L)', price: 200, description: '1.5 liter bottle', image: '🥤' },
    { id: 5, name: 'Mountain Dew (Can)', price: 100, description: '330ml can', image: '🥤' },
    { id: 6, name: 'Fresh Orange Juice', price: 150, description: 'Freshly squeezed orange juice', image: '🧃' },
    { id: 7, name: 'Fresh Lemonade', price: 150, description: 'Refreshing lemonade', image: '🧃' },
    { id: 8, name: 'Water Bottle', price: 50, description: '500ml mineral water', image: '💧' },
  ];

  const deals = [
    { id: 1, name: 'Family Deal', price: 2500, description: '2 Large Pizzas + 2 Drinks + 1 Fries', image: '🎁' },
    { id: 2, name: 'Student Combo', price: 600, description: '1 Burger + 1 Fries + 1 Drink', image: '🎁' },
    { id: 3, name: 'Pizza Combo', price: 1200, description: '1 Medium Pizza + 2 Drinks + 1 Fries', image: '🎁' },
    { id: 4, name: 'Shawarma Combo', price: 700, description: '2 Shawarmas + 2 Drinks', image: '🎁' },
    { id: 5, name: 'Wings Combo', price: 1000, description: '12 Wings + 2 Drinks + 1 Fries', image: '🎁' },
    { id: 6, name: 'Party Pack', price: 5000, description: '4 Large Pizzas + 6 Drinks + 2 Large Fries', image: '🎁' },
  ];

  const MenuSection = ({ title, items, icon, color }) => (
    <section className="mb-16">
      <div className="flex items-center justify-center mb-8">
        <h2 className={`text-3xl font-bold flex items-center gap-3 ${color}`}>
          {icon} {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="text-6xl text-center mb-4">{item.image}</div>
              <h3 className="text-xl font-bold mb-1 text-gray-800">{item.name}</h3>
              {item.size && (
                <p className="text-sm text-gray-500 mb-2 font-medium">Size: {item.size}</p>
              )}
              <p className="text-gray-600 mb-4 text-sm min-h-[40px]">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${color}`}>Rs. {item.price}</span>
                <button
                  onClick={() => handleOrder(item)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center gap-2"
                >
                  💬 Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">Our Menu</h1>
          <p className="text-lg text-gray-600 mb-2">Fresh ingredients, great taste, every time</p>
          <p className="text-sm text-gray-500">All prices in Pakistani Rupees (PKR)</p>
        </div>

        <MenuSection 
          title="Pizzas" 
          items={pizzas} 
          icon="🍕" 
          color="text-red-600" 
        />

        <MenuSection 
          title="Burgers" 
          items={burgers} 
          icon="🍔" 
          color="text-orange-600" 
        />

        <MenuSection 
          title="Shawarma & Rolls" 
          items={shawarmaRolls} 
          icon="🌯" 
          color="text-yellow-600" 
        />

        <MenuSection 
          title="Fries & Sides" 
          items={friesSides} 
          icon="🍟" 
          color="text-amber-600" 
        />

        <MenuSection 
          title="Drinks & Beverages" 
          items={drinks} 
          icon="🥤" 
          color="text-blue-600" 
        />

        <MenuSection 
          title="Deals & Combos" 
          items={deals} 
          icon="🎁" 
          color="text-purple-600" 
        />

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Have Questions? Need Help?</h3>
          <p className="mb-6 text-lg">Call us or message us on WhatsApp</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:03390336786"
              className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/923390336786"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition-colors"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
