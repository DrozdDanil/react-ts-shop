import type { ProductProps } from '../types/product'

interface ProductPopupProps {
	product: ProductProps;
	onClose: () => void;
}

export const ProductPopup = ({ product, onClose}: ProductPopupProps) => {
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
			<div className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
				<button className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors" onClick={onClose}>x</button>
				<h2>{product.title}</h2>
				<p>{product.description}</p>

				<div>{product.price}</div>
			</div>

		</div>
	)
}
