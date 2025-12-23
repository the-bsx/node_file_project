const fs = require("fs");
const path = require("path");

const command_file = path.join(__dirname, "command.txt");

//  check if command.txt exists if not then create
if (!fs.existsSync(command_file)) {
  fs.writeFileSync(command_file, "", "utf-8");

  console.log("created command.txt file sucessfully");
}

// Print welcome messages and instructions
// WHY: User needs to know the app is running and how to use it
console.log('🚀 Node File Handler is running...');
console.log('📝 Watching command.txt for changes\n'); // \n = new line
console.log('Available commands:');
console.log('  • create a file <path>');
console.log('  • delete the file <path>');
console.log('  • rename the file <path> to <new-path>');
console.log('  • add to the file <path> this content: <content>\n');


let lastCommand ="" // hold the last command
function executeCommand(command) {
  // remove the extra spaces from the commands
  command = command.trim();


  // check if command is empty or only spaces
  if (!command || command === lastCommand) {
    console.log("empty command file... skipping!!!\n");
    return;
  }
  lastCommand = command;

  //log the command if recieved
  console.log(`command recived: ${command}`);

  //    wrap everything in try catch block to handle the error properly
  //    File operations can fail (permission denied, storage full etc)
  try {
    // CREATE A FILE
    //  check if the command starts with "create a file "
    if (command.startsWith("create a file")) {
      //  Extract the file path from the command
      const filePath = command.slice("create a file ".length).trim();

      //  Check if the file already exists
      if (fs.existsSync(filePath)) {
        console.log(`file already exists in file path: ${filePath}`);
        return; // exist function , don't create a file
      }

      // create a file with empty content

      fs.writeFileSync(filePath, "", "utf-8");
      console.log(`file created: ${filePath}`);
    }

    // ---  DELETE THE FILE ---
    // else if = "if the previous condition was false, try this one"
    else if (command.startsWith("delete the file ")) {
      // Extract the file path to delete
      const filePath = command.slice("delete the file ".length).trim();

      //  check if file exists or not
      if (!fs.existsSync(filePath)) {
        console.log(`file not found ${filePath}`);
        return;
      }

      // delete the file permanently
      fs.unlinkSync(filePath);
      console.log(`file deleted: ${filePath}\n`);
    }

    //  --- Rename the file ---
    //   Check for rename command with TWO conditions (both must be true)
    else if (command.includes("rename the file ") && command.includes("to")) {
      //  split the command at "to" to seperates old and new path
      // HOW: First remove "rename the file ", then split at " to "
      // EXAMPLE: "rename the file old.txt to new.txt"
      //   → slice(18) → "old.txt to new.txt"
      //   → split(' to ') → ["old.txt", "new.txt"]
      const parts = command.slice("rename the file ".length).split("to");

      // validate that we got only 2 paths (old path and new path)
      if (parts.length != 2) {
        console.log(
          "Invalid rename format. use: rename the file <path> to <new path>"
        );
        return;
      }
      //    Extract old path and new path from the parts
      const old_path = parts[0].trim();
      const new_path = parts[1].trim();

      //    Check if the source file exists
      if (!fs.existsSync(old_path)) {
        console.log(`source file path doesn't exists: ${old_path}\n`);
        return;
      }

      // check if the destination file already exists or not
      if (fs.existsSync(new_path)) {
        console.log(`target file already exists. filepath: ${new_path}\n`);
        return;
      }

      //    Perform the actual rename operation
      //!   This can also change the location of file
      fs.renameSync(old_path, new_path);
      console.log(`File renamed: from ${old_path} to ${new_path}\n`);
    }

    //  --- Add to the file ---
    // Check for add command with TWO conditions (both must be true)
    else if (
      command.includes("add to the file ") &&
      command.includes("this content: ")
    ) {
      // find where "this content:" appears in the command
      const contentIndex = command.indexOf("this content: ");

      // Extract the file path (everything between "add to the file" and "this content: ")
      const file_path = command
        .slice("add to the file ".length, contentIndex)
        .trim();

      // Extract the content to add("everything after the this content: ")
      const content = command.slice(contentIndex + "this content: ".length);

      //check if the target file exists
      if (!fs.existsSync(file_path)) {
        console.log(`Error: File not found ${file_path}`);
        return;
      }

      // Append content to the file
      fs.appendFileSync(file_path, content + "\n", "utf-8");
      console.log(`content added to: ${file_path}`);
    }
    // For unknown commands
    else {
      console.log("❌ Unknown command format\n");
      // Print instructions again to help user
      console.log("Available commands:");
      console.log("  • create a file <path>");
      console.log("  • delete the file <path>");
      console.log("  • rename the file <path> to <new-path>");
      console.log("  • add to the file <path> this content: <content>\n");
    }
  } catch (error) {
    console.error(`Error: ${error}\n`);
  }
}

fs.watch(command_file, (eventType) => {
  // Only respond to 'change' events (file content was modified)
  if (eventType === "change") {
    fs.readFile(command_file, "utf-8", (err, data) => {
      if (err) {
        console.log(`error occured while reading file: ${err}`);
        return;
      }

      executeCommand(data);
    //   fs.writeFileSync(command_file, "", 'utf-8');
    });
  }
});
