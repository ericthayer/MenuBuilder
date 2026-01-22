
import React from 'react';
import { MenuSection } from '../types';

interface MenuCardProps {
  section: MenuSection;
}

const MenuCard: React.FC<MenuCardProps> = ({ section }) => {
  const sectionId = `section-${section.title.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <section className="mb-10" aria-labelledby={sectionId}>
      <div className="flex items-center gap-4 mb-4">
        {section.step && (
          <div 
            className="flex-shrink-0 w-12 h-12 rounded-full border-4 border-[#a51c24] flex items-center justify-center bg-white shadow-sm"
            aria-label={`Step ${section.step}`}
          >
            <span className="text-[#a51c24] font-stencil text-xl font-bold" aria-hidden="true">
              STEP <span className="text-2xl">{section.step}</span>
            </span>
          </div>
        )}
        <h2 
          id={sectionId}
          className="text-3xl font-stencil text-[#a51c24] uppercase tracking-tighter border-b-2 border-[#a51c24] flex-grow"
        >
          {section.title}
        </h2>
      </div>

      <div 
        role="list"
        className={`grid gap-x-8 gap-y-4 ${
          section.layout === 'grid-3' ? 'grid-cols-1 md:grid-cols-3' : 
          section.layout === 'grid-2' ? 'grid-cols-1 md:grid-cols-2' : 
          'grid-cols-1'
        }`}
      >
        {section.items.map((item, idx) => {
          const itemId = `${sectionId}-item-${idx}`;
          const descId = `${itemId}-desc`;
          return (
            <div 
              key={idx} 
              role="listitem"
              className="flex flex-col border-b border-black/5 pb-2 md:border-0"
              aria-labelledby={itemId}
            >
              <div className="flex justify-between items-baseline gap-2">
                <span 
                  id={itemId}
                  className="font-bold text-xl text-black leading-tight"
                >
                  {item.name}
                </span>
                {item.price && (
                  <span 
                    className="font-stencil font-bold text-[#a51c24] text-lg shrink-0"
                    aria-label={`Price: ${item.isUpcharge ? 'Upcharge' : ''} ${item.price}`}
                  >
                    {item.isUpcharge ? `*${item.price} Upcharge` : item.price}
                  </span>
                )}
              </div>
              {item.description && (
                <p 
                  id={descId}
                  className="text-sm text-gray-700 italic font-medium leading-tight mt-1"
                  aria-label="Description"
                >
                  {item.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MenuCard;
