import 'dotenv/config';
import {Langbase} from 'langbase';
import {readFile} from 'fs/promises';
import path from 'path';

// console.log('OPENAI:', process.env.LANGBASE_API_KEY);

const langbase = new Langbase({
	apiKey: process.env.LANGBASE_API_KEY!,
});

async function main(){
//   console.log(process.cwd());
//   console.log(process.env.LANGBASE_API_KEY);

  const cwd = process.cwd();
  const memoryName = 'knowledge-base'; 

  const langbaseFaq = await readFile(path.join(cwd, 'docs', 'the-power-of-positive-thinking.pdf'));


// Upload the doc to Langbase memory

//Upload the demo FAQ document to the memory and print the success upload document message to the console.
  const faqResult = await langbase.memories.documents.upload({
    memoryName,
    contentType: 'application/pdf',
    documentName: 'the-power-of-positive-thinking.pdf',
    document: langbaseFaq,
    meta: {category: 'Learning', topic: 'Positive thinking'},
  });

  console.log(faqResult.ok ? '✓ FAQ doc uploaded' : '✗ FAQ doc failed');
}

main();