export const load = async ({ params, parent }) => {
	let newArr = [];

	const { res } = await parent();
	newArr = res.filter(product => product.category === params.category)

	return {
		category: params.category,
		content: newArr
	}
}


