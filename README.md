🗂️ Node File Handler (Command-Based File Manager)

A simple Node.js file automation project that lets you manage files by writing plain English commands inside a text file.

The app continuously watches command.txt and executes file operations whenever the file is updated.

✨ Key Features

✅ Create files
❌ Delete files
✏️ Rename files
➕ Append content to files
👀 Real-time file watching using fs.watch()
🛡️ Safe error handling (file not found, duplicates, invalid commands)

🛠️ Tech Stack

Node.js

Built-in modules:

fs (File System)

path

🚫 No external libraries required

📂 Project Structure
project-folder/
│
├── index.js        # Main Node.js program
├── command.txt     # Write commands here
└── README.md

⚙️ How It Works

The app checks if command.txt exists
→ If not, it creates it automatically

Node.js watches the file continuously

When you:

Write a command

Save the file

➡️ The command is read, parsed, and executed instantly

▶️ How to Run the Project
Step 1: Open terminal in project folder
Step 2: Run the app
node index.js


You should see:

🚀 Node File Handler is running...
📝 Watching command.txt for changes

🧾 How to Use

Open command.txt

Write one command

Save the file

Watch the terminal for output

🧠 Supported Commands
📄 Create a File
create a file test.txt

❌ Delete a File
delete the file test.txt

✏️ Rename a File
rename the file old.txt to new.txt

➕ Add Content to a File
add to the file notes.txt this content: Hello World


Content is appended, not overwritten

⚠️ Important Notes

⚡ Commands are case-sensitive
⚡ Only one command at a time
⚡ Same command won’t execute again unless changed
⚡ File paths can be relative or absolute

🎯 Learning Goals

This project helps you understand:

Node.js file system (fs)

Real-time file watching

Command parsing using strings

Error handling with try...catch

Automation logic used in CLI tools
