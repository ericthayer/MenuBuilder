
import React, { useState, useEffect } from 'react';
import MenuCard from './components/MenuCard';
import AIChatAssistant from './components/AIChatAssistant';
import AITools from './components/AITools';
import { MenuSection } from './types';
import { Phone, MapPin, Facebook, Instagram, Loader2, Key, Utensils, Sparkles } from 'lucide-react';

const MENU_DATA: MenuSection[] = [
  {
    title: "Pick -A- Pasta",
    step: 1,
    layout: 'grid-2',
    items: [
      { name: "Fettuccine", price: "7.50" },
      { name: "Mostaccioli", price: "7.50" },
      { name: "Bow Tie", price: "7.50" },
      { name: "Spaghetti", price: "7.50" },
      { name: "Wheat Penne", price: "7.50" },
      { name: "Gluten Free", price: "Rice or Chickpea" }
    ]
  },
  {
    title: "Stuffed Ravioli",
    layout: 'column',
    items: [
      { name: "Portobello Mushroom", price: "9.99" },
      { name: "Seafood / Lobster, Shrimp & Scallops", price: "9.99" },
      { name: "Gluten Free Cheese Ravioli", price: "9.99" }
    ]
  },
  {
    title: "Select -A- Sauce",
    step: 2,
    layout: 'grid-2',
    items: [
      { name: "Shell's Original Red", description: "Centuries Old Family Recipe" },
      { name: "Shell's Pink Sauce", description: "Original Red & Alfredo Mixed" },
      { name: "Spicy Pink Sauce", description: "Shell's Pink Sauce with a Kick!" },
      { name: "Spicy Red Clam", description: "Clams in Original Red with a Kick!" },
      { name: "Alfredo", description: "A Blend of Cream & Italian Cheeses" },
      { name: "Naked", description: "Olive Oil & Butter with Sweet Basil & Garlic" }
    ]
  },
  {
    title: "Toss -A- Topper",
    step: 3,
    layout: 'grid-2',
    items: [
      { name: "Chicken Breast Strips", description: "Marinated, Baked with Italian Seasoning", price: "4.50" },
      { name: "Mushrooms", description: "Sauteed in Butter & Garlic", price: "1.50" },
      { name: "Spicy Chicken Strips", description: "Baked with Blackened Spice", price: "4.50" },
      { name: "Melted Cheeses", description: "Mozzarella and Fresh Parmesan", price: "1.50" },
      { name: "Homemade Meatball", description: "2 Meatballs to Top off any Bowl", price: "5.00" },
      { name: "Broccoli", description: "Sauteed in Butter & Garlic", price: "1.50" },
      { name: "Italian Sausage", description: "2 Zesty Links to Add to any Bowl", price: "5.00" },
      { name: "Sauteed Peppers & Onions", description: "Sauteed Peppers & Onions in Olive Oil & Garlic", price: "1.50" },
      { name: "Combo", description: "1 Meatball & 1 Sausage", price: "5.00" },
      { name: "Add'l Breadstick", description: "Extra bread to sop up the sauce", price: "1.50" }
    ]
  },
  {
    title: "Pick-A-Sandwich",
    layout: 'column',
    items: [
      { name: "Meatball Sandwich", description: "Shell's Homemade Meatballs & Provolone Cheese", price: "9.99" },
      { name: "Italian Sausage Sandwich", description: "Stacked Sausage Links & Provolone Cheese", price: "9.99" },
      { name: "Italian Submarine Sandwich", description: "Pepperoni, Coppacola, Salami, Provolone & Mayo", price: "9.99" }
    ]
  },
  {
    title: "Choose -A- Salad",
    layout: 'column',
    items: [
      { name: "House Salad", description: "Tossed Romaine & Iceburg Lettuce with Mozzarella Cheese, Tomato, Red Onion, Olives and Croutons", price: "5.50" },
      { name: "Tomato / Onion Salad", description: "Tomatoes, Red Onions & Feta Cheese Soaked in Shell's Homemade Italian Dressing", price: "5.50" }
    ]
  },
  {
    title: "Appetizers",
    layout: 'grid-2',
    items: [
      { name: "Wings (6)", price: "10.99" },
      { name: "Mozzarella Sticks (8)", price: "9.50", description: "with Sauce" },
      { name: "Toasted Ravioli (10)", price: "9.50", description: "with Sauce" },
      { name: "Bread Sticks (6)", price: "9.50", description: "with Sauce" },
      { name: "Loaded Fries", price: "9.50" }
    ]
  },
  {
    title: "Desserts",
    layout: 'column',
    items: [
      { name: "Cannoli", price: "3.99", description: "Fried Pastry Dough with a Creamy Filling" },
      { name: "Tiramisu", price: "6.25" },
      { name: "Gelato", price: "3.99" }
    ]
  }
];

const App: React.FC = () => {
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'menu' | 'ai'>('menu');

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    setHasApiKey(true);
  };

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto text-[#a51c24]">
            <Key size={40} />
          </div>
          <h1 className="text-3xl font-stencil text-[#a51c24]">Access Required</h1>
          <p className="text-gray-600">
            To experience the AI-powered features of our digital menu, please select a valid Google AI Studio API key.
          </p>
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block text-sm text-blue-600 underline"
          >
            Learn about API billing
          </a>
          <button
            onClick={handleSelectKey}
            className="w-full bg-[#a51c24] text-white py-4 rounded-xl font-bold text-lg hover:bg-red-800 transition-colors shadow-lg"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  if (hasApiKey === null) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <Loader2 className="animate-spin text-white" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 md:px-10 flex flex-col items-center">
      {/* Container with parchment background */}
      <main className="max-w-6xl w-full parchment-bg p-8 md:p-16 rounded-sm shadow-inner relative overflow-hidden">
        
        {/* Decorative elements - Italian flag strips */}
        <div className="absolute top-0 left-0 w-8 h-full bg-[#008c45] opacity-20"></div>
        <div className="absolute top-0 right-0 w-8 h-full bg-[#a51c24] opacity-20"></div>

        {/* Header Section */}
        <header className="flex flex-col items-center text-center mb-10 border-b-4 border-double border-black pb-10">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-black rounded-full p-2 bg-white flex items-center justify-center shadow-md overflow-hidden">
               <img src="https://picsum.photos/id/292/200/200" alt="Pasta Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="text-left">
              <h1 className="text-5xl md:text-7xl font-stencil text-[#a51c24] leading-none tracking-tighter">
                PASTA
                <span className="block text-black text-2xl md:text-3xl mt-2">FOR THE PEOPLE</span>
              </h1>
              <p className="mt-2 text-sm md:text-base font-bold italic tracking-widest text-gray-700">The way Italian should be!</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm md:text-base font-bold uppercase tracking-widest mt-6">
            <div className="flex items-center gap-2">
              <Phone size={18} aria-hidden="true" className="text-[#a51c24]" /> 
              <span aria-label="Phone number">(573) 693-9171</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} aria-hidden="true" className="text-[#008c45]" /> 
              <span aria-label="Address">3924 Jr Prewitt Pkwy, Unit C, Osage Beach</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Visit our Facebook"><Facebook size={20} className="hover:text-[#a51c24]" /></a>
              <a href="#" aria-label="Visit our Instagram"><Instagram size={20} className="hover:text-[#a51c24]" /></a>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <nav 
          role="tablist" 
          aria-label="Menu Sections" 
          className="flex justify-center mb-12 border-b-2 border-black/10 gap-2 md:gap-4 p-1"
        >
          <button
            id="tab-menu"
            role="tab"
            aria-selected={activeTab === 'menu'}
            aria-controls="panel-menu"
            onClick={() => setActiveTab('menu')}
            className={`flex items-center gap-2 px-6 py-3 font-stencil text-xl transition-all rounded-t-lg border-x-2 border-t-2 ${
              activeTab === 'menu' 
                ? 'bg-[#a51c24] text-white border-[#a51c24] translate-y-px' 
                : 'bg-white/50 text-gray-600 border-transparent hover:bg-white'
            }`}
          >
            <Utensils size={20} />
            MENU REVIEW
          </button>
          <button
            id="tab-ai"
            role="tab"
            aria-selected={activeTab === 'ai'}
            aria-controls="panel-ai"
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-2 px-6 py-3 font-stencil text-xl transition-all rounded-t-lg border-x-2 border-t-2 ${
              activeTab === 'ai' 
                ? 'bg-[#008c45] text-white border-[#008c45] translate-y-px' 
                : 'bg-white/50 text-gray-600 border-transparent hover:bg-white'
            }`}
          >
            <Sparkles size={20} />
            AI STUDIO
          </button>
        </nav>

        {/* Tab Panels */}
        <div 
          id="panel-menu" 
          role="tabpanel" 
          aria-labelledby="tab-menu"
          className={activeTab === 'menu' ? 'block' : 'hidden'}
        >
          {/* Main Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
            <div className="space-y-4">
              <MenuCard section={MENU_DATA[0]} />
              <MenuCard section={MENU_DATA[1]} />
              <MenuCard section={MENU_DATA[2]} />
            </div>
            <div className="space-y-4">
              <MenuCard section={MENU_DATA[3]} />
              <MenuCard section={MENU_DATA[4]} />
            </div>
          </div>

          <div className="my-10 h-1 bg-[#a51c24]/20" aria-hidden="true"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
            <div>
              <MenuCard section={MENU_DATA[5]} />
              <MenuCard section={MENU_DATA[6]} />
            </div>
            <div className="space-y-4">
                <MenuCard section={MENU_DATA[7]} />
                
                <section className="bg-[#a51c24]/5 p-6 rounded-lg border-2 border-[#a51c24] mt-8" aria-labelledby="beverages-title">
                  <h2 id="beverages-title" className="text-2xl font-stencil text-[#a51c24] mb-4 uppercase">Beverages</h2>
                  <div role="list" className="grid grid-cols-2 gap-x-6 gap-y-2 font-bold">
                    {[
                      { name: "Fountain Drinks", price: "2.65" },
                      { name: "Beer", price: "4.00" },
                      { name: "Coffee • Tea • Milk", price: "2.50" },
                      { name: "Premium Beer", price: "5.00" },
                      { name: "Italian Soda", price: "3.50" },
                      { name: "Wine", price: "6.00" }
                    ].map((bev, i) => (
                      <div key={i} role="listitem" className="flex justify-between border-b border-black/5 pb-1">
                        <span>{bev.name}</span> 
                        <span className="font-stencil text-[#a51c24]" aria-label={`Price: ${bev.price}`}>{bev.price}</span>
                      </div>
                    ))}
                  </div>
                </section>
            </div>
          </div>
        </div>

        <div 
          id="panel-ai" 
          role="tabpanel" 
          aria-labelledby="tab-ai"
          className={activeTab === 'ai' ? 'block' : 'hidden'}
        >
          <AITools />
          <div className="bg-white/80 p-8 rounded-2xl border-2 border-black/10 mt-8 text-center">
            <h3 className="text-2xl font-stencil text-black mb-4">Culinary Visualization</h3>
            <p className="text-gray-600 mb-6 italic max-w-2xl mx-auto">
              Our AI Studio allows you to visualize your personalized pasta bowls before they hit the kitchen. Use the tools above to generate a preview of your dream meal!
            </p>
            <div className="flex justify-center gap-4">
              <div className="w-32 h-32 rounded-lg bg-gray-200 animate-pulse"></div>
              <div className="w-32 h-32 rounded-lg bg-gray-200 animate-pulse"></div>
              <div className="w-32 h-32 rounded-lg bg-gray-200 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center border-t-2 border-black pt-10">
          <p className="font-stencil text-xl uppercase tracking-tighter">SHELLSPASTAEMPORIUM.NET</p>
          <p className="mt-4 text-xs italic text-gray-500">
            © 2024 Shell's Pasta Emporium. All Rights Reserved. APCA/WCAG 2.1 Compliant Digital Menu.
          </p>
        </footer>
      </main>

      <AIChatAssistant />
    </div>
  );
};

export default App;
