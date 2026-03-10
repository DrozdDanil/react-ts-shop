import Categories from "./Categories";
import SearchInput from "./SearchInput/SearchInput";

export const NavigationPanel = () => {
	return (
		<div className='max-w-6xl mx-auto flex justify-between items-center'>
			<h1 className="text-2xl font-bold text-blue-600">Sneakers.bw</h1>
			<Categories/>
			<SearchInput/>
			<div className="text-lg">Корзина (0)</div>
		</div>	
	);
}


export default NavigationPanel;