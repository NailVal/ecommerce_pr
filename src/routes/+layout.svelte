<script>
	import '../app.css'
	let { children } = $props();
</script>

<div class="main_ctn">
	<div></div>
	<div class="main_chat">
		{@render children()}
	</div>	
</div>

<style>
	.main_ctn {
		min-height: 100vh;
		background-color: lightblue;

	}

	.main_chat {
		display: flex;
		justify-content: center;
		align-items: flex-end;
	}
</style>



