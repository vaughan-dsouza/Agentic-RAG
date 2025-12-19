import {runMemoryAgent} from './agents';

async function main(){
  const chunks = await runMemoryAgent('What is the cure for heatache?');
  console.log('Memory chunk:', chunks);
}

main();