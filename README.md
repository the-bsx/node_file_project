Node File Handler

A simple Node.js application that performs file operations by reading commands from a text file.

Description

This project watches a file named command.txt.
Whenever you write a command in that file and save it, Node.js automatically executes the command.

You can create, delete, rename files, and add content to files using simple English commands.

Features

Create files

Delete files

Rename files

Add content to files

Automatically watches command.txt for changes

Requirements

Node.js installed on your system

How to Run

Open terminal in the project folder

Run the following command:

node index.js


The program will start and create command.txt if it does not exist.

How to Use

Open command.txt

Write one command

Save the file

The command will execute automatically

Available Commands
Create a file
create a file test.txt

Delete a file
delete the file test.txt

Rename a file
rename the file old.txt to new.txt

Add content to a file
add to the file notes.txt this content: Hello World

Notes

Commands are case-sensitive

Only one command at a time

File paths can be relative or absolute

Same command will not run again unless changed

Purpose of This Project

This project is made for learning:

Node.js fs module

File watching using fs.watch()

String parsing
