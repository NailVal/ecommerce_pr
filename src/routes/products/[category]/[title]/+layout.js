

export const load = async ({ params, fetch }) => {
	const data = await fetch('https://fakestoreapi.com/products');
	const res = await data.json();
	const product = res.find(pr => pr.title === params.title)

	return {
		product
	}	
}
