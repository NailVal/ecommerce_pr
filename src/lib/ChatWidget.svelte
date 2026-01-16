<script>
	const { msgPageArr } = $props();
</script>

<ul>
	{#each msgPageArr as msg}
		<li>{msg}</li>
	{/each}
</ul>

<style>
	ul {
		min-width: 500px;
		width: 1000px;
		height: 700px;
	}

	li {
		list-style-type: none;
		border: 1px solid black;
		margin: 10px 0;
		padding-top: 15px;
		padding-bottom: 30px;
		padding-left: 30px;
		border-radius: 16px;
	}
</style>