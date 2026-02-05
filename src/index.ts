import "dotenv/config";
import { BraintrustCallbackHandler } from "@braintrust/langchain-js";
import {ChatOpenAI} from "@langchain/openai";
import {initLogger} from "braintrust";

initLogger({
  projectName: "My Project",
  apiKey: process.env.BRAINTRUST_API_KEY,
});

const handler = new BraintrustCallbackHandler({debug: true});

async function main(){
  const model = new ChatOpenAI({
    model: "gpt-4o-mini",
  });

  const result = await model.invoke(
    "Tell me a story about a joke",
    { callbacks: [handler] }
    );

  console.log(result);
}

main();