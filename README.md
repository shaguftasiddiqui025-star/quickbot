\# Quickbot – AI Chatbot



Quickbot is a simple command-line AI chatbot built using Node.js, LangChain,LangGraph and the Cohere API.



The main goal of this project is to understand how AI applications work and how to connect a language model with a Node.js application.



\## Features



\- Interact with an AI chatbot through the terminal.

\- Connect to an AI model using the Cohere API.

\- Maintain conversation message history during a session.

\- Store API configuration locally.

\- Run the chatbot using a simple CLI command.



\## Technologies Used



\- Node.js

\- JavaScript

\- LangChain

\- Cohere API

\- npm



\## Project Structure



```text

05-claudecode/

├── src/

│   ├── ai/

│   │   ├── graph.js

│   │   ├── model.js

│   │   └── tool.js

│   ├── utils/

│   │   ├── config.utils.js

│   │   ├── constant.utils.js

│   │   └── rl.utils.js

│   └── index.js

├── index.html

├── script.js

├── style.css

├── serve.js

├── package.json

├── package-lock.json

└── README.md

```



\## Installation and Setup



1\. Clone the repository:



```bash

git clone https://github.com/shaguftasiddiqui025-star/quickbot.git

```



2\. Navigate to the project folder:



```bash

cd quickbot

```



3\. Install dependencies:



```bash

npm install

```



4\. Run the application:



```bash

quickbot

```



Make sure Node.js is installed on your computer.



\## API Configuration



Quickbot requires a valid Cohere API key.



On the first run, the application asks for your API key and stores it in a local configuration file.



Never share your API key or upload it to GitHub.



\## Learning Goals



Through this project, I explored:



\- Building a command-line application using Node.js.

\- Connecting an AI model to an application.

\- Working with LangChain.

\- Managing API keys and configuration files.

\- Understanding basic LLM application workflows.



\## Future Improvements



\- Improve the chatbot's terminal interface.

\- Add better error handling.

\- Add an exit command.

\- Improve conversation handling.

\- Add more AI features.



\## Author



\*\*Shagufta Siddiqui\*\*



GitHub: https://github.com/shaguftasiddiqui025-star

