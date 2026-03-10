import NavigationPanel from "./NavigationPanel";

export const Header = () => {
	return (
		<header className='bg-white shadow-sm p-4 mb-8 fixed top-0 w-full z-50'>
			<NavigationPanel></NavigationPanel>	
		</header>
	);
}

export default Header;