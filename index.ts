import { runMemoryAgent, runAiSupportAgent } from './agents';

async function main() {
	const query = 'How do think positively?';
	const chunks = await runMemoryAgent(query);

	const completion = await runAiSupportAgent({
		chunks,
		query,
	});

	console.log('Completion:', completion);
}

// async function main(){
//   const chunks = await runMemoryAgent('What is the cure for heatache?');
//   console.log('Memory chunk:', chunks);
// }

main();