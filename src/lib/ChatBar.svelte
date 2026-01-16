<script>
//	let msg = $state('');
	let { msg = $bindable(), msgArr, add } = $props();

	$inspect(msgArr)
	const addToMsg = () => {
		msgArr.push(msg);
		add();
	}

</script>

<div>
	<input type="text" bind:value={msg}>
	<button onclick={addToMsg}>⬆</button>
</div>

<style>
	div {
		position: relative;
		width: 1000px;
		height: 50px;
		display: flex;
	}
	input {
		box-sizing: border-box;
		flex-grow: 1;
		border: 0;
		outline: 1px solid black;
		border-radius: 16px;

	}
	button {
		position: absolute;
		height: 40px;
		width: 40px;
		top: calc((50px - 40px) / 2);
		right: 7px;
		border: 0;
		border-radius: 50%;
		outline: 1px solid black;
	}
	button:hover {
		cursor: pointer;
	}
	
</style>