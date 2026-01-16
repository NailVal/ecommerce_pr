<script>
	let { data } = $props();
	let productsArr = $state([...data.content]);
	$inspect(productsArr);

	const sortByPrice = () => {
		productsArr.sort((a, b) => a.price - b.price);
	}
</script>

<div class="page">
	<h2>{data.category}</h2>
	<div class="ctn">
		<div class="widget">
			<ul>
				<li><h2>Filters</h2></li>
				<li><button onclick={() => sortByPrice()}>Price</button></li>
				<li>Auto-Ship</li>
				<li>Candle Form</li>
				<li>Color</li>	
			</ul>
		</div>
		<ul class="products">
			{#each productsArr as product}
				<li>
					<a href={`${data.category}/${product.title}`}>
						<h2>{product.title}</h2>
						<img src={product.image} height="200" width="200">
						<div class="price">{product.price}$</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	li {
		list-style-type: none;
	}
	.page {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		display: flex;
		min-height: 100vh;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		gap: 50px; 
	}
	.ctn {
		display: flex;
		width: 1000px;
		height: min-content;
		gap: 20px;
	}
	.widget {
		flex: 1;
		height: min-content;
	}
	.widget ul li {
		margin-bottom: 15px;
		font-size: 20px;
		border-bottom: 1px dotted black;
	}
	ul.products {
		flex: 3;
		display: flex;
		gap: 20px;
		flex-wrap: wrap;
	}
	.products li {
		flex: 1;
		flex-basis: 200px;
		border: 1px solid black;
	}
	.products li h2 {
		height: min-content;
		background-color: white;
		text-align: center;
		text-decoration: none;
	}
	.price {
		align-items: flex-end;
	}
	button {
		border: 0;
		background-color: inherit;
		font-size: inherit;
	}
	button:hover {
		cursor: pointer;
	}
</style>