export const load = async ({ fetch }) => {
	const data = await fetch('https://fakestoreapi.com/products');
	const res = await data.json();

	return {
		res
	}
}