<script>
	let { data } = $props();
	$inspect(data.product);
	const { product } = data;
</script>

<div class="page">
	<div class="ctn">
		<div class="main_info">
			<img src={product.image} height="300" width="300">
			<div>
				<h2>{product.title}</h2>
				<div>{product.description}</div>
			</div>
			<div class="buy_btn">
				<div>{product.price}$</div>
				<button>Buy now</button>
				<p>By clicking the above button, you agree to the Store Terms of Use.</p>
			</div>
		</div>
		<div class="down_info">
			<div>
				<div>Category</div>
				<div>{product.category}</div>
			</div>	
			<div>
				<div>In stock</div>
				<div class="data">{product.rating.count}</div>
			</div>	
			<div>
				<div>Rating</div>
				<div class="data">{product.rating.rate}</div>
			</div>
		</div>
		<div class="reviews">Reviews</div>
	</div>
</div>

<style>
	.page {
		min-height: 100%;
		display: flex;
		justify-content: center;
	}
	.ctn {
		display: flex;
		width: 70%;
		flex-direction: column;
		gap: 50px;
	}
	.main_info {
		display: flex; 
	}
	.buy_btn {
		background-color: whitesmoke;
		width: 450px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		box-shadow: 3px 4px 7px grey;
		border-radius: 8px;
		gap: 10px;
	}
	.buy_btn p {
		text-align: center;
	}
	.buy_btn div {
		font-size: 22px;
	}
	.buy_btn button {
		background-color: darkorange;
		border: 0;
		width: 90%;
		height: 25px;
		border-radius: 8px;
		font-size: 16px;
		font-weight: 600;
	}
	.buy_btn button:hover {
		cursor: pointer;
	}
	img {
		margin: 0 25px 25px 0;
	}
	.down_info {
		border: 1px solid black;
		display: flex;
	}
	.down_info > * {
		flex: 1;
		text-align: center;
	}
	.data {
	}
	.down_info > div > div {
		margin: 10px 0;
	}
</style>