<script>
	import ChatBar from '$lib/ChatBar.svelte';
	import ChatWidget from '$lib/ChatWidget.svelte';

	let msgArr = $state([]);
	let { msg = $bindable(), add, msgPageArr } = $props();
</script>

<div class="ctn">
	<ChatWidget {msgPageArr} />
	<ChatBar bind:msg={msg} {msgArr} {add} />
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: center;
		width: min-content;
		border: 1px solid black;
		border-top-left-radius: 14px;
		border-top-right-radius: 14px;
		background-color: lightgrey; 
	}
</style>