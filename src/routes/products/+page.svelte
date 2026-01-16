<script>
	let { data } = $props();
	let categories = $state([]);
	let productsByCategory = $state([]);
	$inspect(data.res);
//	$inspect(productsByCategory);

	if (data.res) {
		data.res.forEach((product, index) => {
			if (categories.includes(product.category)) {
				return;
			}
			else {
				categories.push(product.category);
			}
		})
	}
	$inspect(categories)
</script>

<div>
	New page
	<ul>
		{#each categories as category}
			<li><a href={`/products/${category}`}>{category}</a></li>
		{/each}
	</ul>
</div>

<style>
	li {
		list-style-type: none;
		margin-bottom: 0 20px;
	}
	a {
		font-size: 20px;
	}
</style>