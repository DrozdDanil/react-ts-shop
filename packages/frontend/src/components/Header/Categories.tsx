const audience = ['Women', 'Men', 'Children']

export const audienceList = () => {
	return(
		<div className="flex">
			{audience.map((audienceType, index) => (
				<div key={index} className="category-item pr-3">
					{audienceType}
				</div>
			))}
		</div>
	);
}

export default audienceList;