#!/usr/bin/env node

import { ensureConfigFile, getApiKey } from "./utils/config.utils.js"
import { HumanMessage, SystemMessage } from "langchain"
import graph from "./ai/graph.js"
import rl from "./utils/rl.utils.js"

await ensureConfigFile()
await getApiKey()

let messages = [
    new SystemMessage("You are Quickbot, a helpful AI assistant. Give clear and friendly answers.")
]

while (true) {
    const userInput = await rl.question("You: ")

    if (userInput.toLowerCase() === "exit") {
        console.log("Quickbot: Goodbye!")
        rl.close()
        break
    }

    const response = await graph.invoke({
        messages: [...messages, new HumanMessage(userInput)]
    })

    messages = response.messages

    console.log("\nQuickbot:", response.messages.at(-1).content, "\n")
}


