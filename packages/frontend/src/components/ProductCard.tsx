import { useState } from 'react';
import { type ProductProps } from '../types/product'
import { ProductPopup } from './ProductPopup';

export const ProductCard = ( props : ProductProps) => {
	const[isOpen, setIsOpen] = useState(false);
	
	const{ title, price, image } = props;
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        <p className="text-xl font-bold text-blue-600 mt-1">${price}</p>
        <button 
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
			Buy now
        </button>

	</div>

	{isOpen && (
		<ProductPopup
			product={props}
			onClose={() => setIsOpen(false)}/>
	)}

    </div>

  );
};
