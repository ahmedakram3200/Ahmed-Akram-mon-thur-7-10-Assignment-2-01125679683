console.log("Q1");
function file_info() {
  console.log({
    file_path: __filename,
    directory: __dirname
});
}
file_info();
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q2");
function file_name(filePath) {
  const parts = filePath.split("/");
  const fileName = parts[parts.length - 1];
  return fileName;
}
const result = file_name("/user/files/report.pdf");
console.log(result);
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q3");
function build_a_path(file) {
  return file.dir + "/" + file.name + file.ext;
}
var input = { dir: "/folder", name: "app", ext: ".js" };
var output = build_a_path(input);
console.log(output);
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q4");
function file_extension(path) {
  var lastDot = path.lastIndexOf(".");
  return path.substring(lastDot);
}
var input = "/docs/readme.md";
var output = file_extension(input);
console.log(output);
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q5");
function parse_path(path) {
  var lastSlash = path.lastIndexOf("/");
  var fileName = path.substring(lastSlash + 1);
  var lastDot = fileName.lastIndexOf(".");
  var name = fileName.substring(0, lastDot);
  var ext = fileName.substring(lastDot);
  return { name: name, ext: ext };
}
var examplePath = "/home/app/main.js";
var show = parse_path(examplePath);
console.log(show);
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q6");
function absolute_path(path) {
  if (path.startsWith("/")) {
    return true;
  } else {
    return false;
  }
}
console.log(absolute_path("/home/user/file.txt"));
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q7");
function merge_path(x, y, z) {
  return x + "/" + y + "/" + z;
}
console.log(merge_path("src", "components", "App.js")); 
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q8");
const path = require("path");
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q9");
function merge_two_paths(path1, path2) {
  return path1 + "/" + path2;
}
console.log(merge_two_paths("/folder1", "folder2/file.txt"));
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
/*console.log("Q10");
// first we creat a test file to delete it
var fs = require("fs");
function new_file(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log("Error writing file:", err);
    } else {
      console.log("File saved!");
    }
  });
}
new_file("test.txt", "this is a test");
// then we write the function that delete the file
var fs = require("fs"); 
function delete_file(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error deleting file:", err);
    } else {
      console.log("The " + filePath + " is deleted.");
    }
  });
}
delete_file("./test.txt");
console.log("//////////////////////////////////////////////");
console.log("Q11");
const fs = require("fs");
function createFolder(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.log("Error creating folder:", err);
  }
}
createFolder("new_folder");*/
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q12");
var EventEmitter = require("events");
var emitter = new EventEmitter();
emitter.on("start", function () {
console.log("Welcome event triggered!");
});
emitter.emit("start");
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q13");
var EventEmitter = require("events");
var emitter = new EventEmitter();
emitter.on("login", function (username) {
  console.log("User logged in: " + username);
});
emitter.emit("login", "Ahmed");
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q14");
var fs = require("fs");
const content = fs.readFileSync("./text.txt", "utf8");
console.log("the file content => " + content);
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q15");
var fs = require("fs");
fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) {
    console.log("Error writing file:", err);
  } else {
    console.log("File has been saved!");
  }
});
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q16");
var fs = require("fs");
function check_if_exists(path) {
  const exists = fs.existsSync(path);
  console.log(exists);
}
check_if_exists("./text.txt");
console.log("//////////////////////////////////////////////");
//////////////////////////////////////////////////////////////
console.log("Q17");
const os = require("os");
function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(getSystemInfo());
console.log("//////////////////////////////////////////////");