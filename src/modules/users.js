const fs = require("fs");
const path = require("path");

function readUsers(callback) {
  const filePath = path.join(__dirname, "../data/users.json");
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      callback(err);
    } else {
      callback(null, JSON.parse(data));
    }
  });
}

module.exports = readUsers;