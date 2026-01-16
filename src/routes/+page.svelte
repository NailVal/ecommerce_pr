<script>
	import Chat from '$lib/Chat.svelte';

	import first_pic from '$lib/assets/first_pic.jpg';
	import sec_pic from '$lib/assets/sec_pic.jpg';
	import PhotoContainer from '$lib/PhotoContainer.svelte';

	let msgPageArr = $state([]);
	let msg = $state('');
	let total = $state('');

	let imgArr = $state([first_pic, sec_pic]);

	$inspect(msgPageArr);

	async function add() {
		if (msg) {
			msgPageArr.push(msg)
			setTimeout(() => {
				msgPageArr[msgPageArr.length] = 'Loading';
			}, "300")
		}
		const res = await fetch('/', {
			method: 'POST',
			body: JSON.stringify({ question: `${msg}` }),
			headers: {
				'content-type': 'application/json'
			}
		});
		total = await res.json();
		msgPageArr[msgPageArr.length - 1] = total.aiText;
	}
</script>

<div>
	<PhotoContainer {imgArr} />
	<Chat bind:msg={msg} {add} {msgPageArr} />
	<a href="/products">See products</a>
</div>

