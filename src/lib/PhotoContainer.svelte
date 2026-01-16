<script>

	let count = $state(0);
	let { imgArr } = $props();

	$effect(() => {

	})

	$inspect(count);

	const toLeft = () => {
		if (count <= 0) { 
			count = imgArr.length - 1;
		} 
		else { 
			count--; 
		} 
	}
	const toRight = () => {
		if (count >= imgArr.length - 1) {
			count = 0;
		}
		else {
			count++;
		}
	}

</script>


{#if imgArr}
	<div>
		{#each imgArr as img, i}
			<img class={count == i ? 'visible': ''} src={img} alt="pic" width="750" height="500" />
			<div class="bar">
				<div class="scale"></div>
			</div>	
		{/each}
		<button onclick={toLeft}>To Left</button>
		<button onclick={toRight}>To Right</button>
	</div>
{/if}

<style>
	div {
		position: relative;
		height: 500px;
		width: 750px !important;
		margin-top: 100px;
		width: auto;
	}
	img {
		position: absolute;
		visibility: hidden;
	}
	button {
		position: absolute;
		top: 50%;
	}
	button:nth-of-type(1) {
		left: -50px;
	}
	button:nth-of-type(2) {
		right: -60px;
	}
	img.visible {
		visibility: visible;
	}
	.bar {
		width: 700px !important;
		height: 10px;
		background-color: whitesmoke;
		border-radius: 8px;
		position: absolute;
		left: 25px;
		bottom: 15px;
	}
	.scale {
		height: 15px;
		width: 20px;
		background-color: grey;
	}

</style>