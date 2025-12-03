const fs = require("fs");
const { HTMLToJSON } = require("html-to-json-parser");
const { JSONToHTML } = require("html-to-json-parser");

const data = fs.readFileSync("questions.htm", "utf-8");
console.log("running");

async function migrateToJSON(data) {
  const json = await HTMLToJSON(data, true);
  const parsedJSON = JSON.parse(json);
  let questionListTableJSON = {};
  findQuestionTableInJSON(parsedJSON, questionListTableJSON);
  const filteredQuestionsList = [];
  let newQuestion = { type: "table", content: [] };
  for (const row of questionListTableJSON.content) {
    if (isNewQuestionRow(row)()) {
      newQuestion = { type: "table", content: [] };
      newQuestion.content.push(row);
      filteredQuestionsList.push(newQuestion);
      continue;
    } else {
      newQuestion.content.push(row);
    }
  }
  console.log(filteredQuestionsList.length);
  const finalHTMLinJSON = {
    type: "body",
    content: randomizeQuestions(filteredQuestionsList),
  };
  let result = await JSONToHTML(finalHTMLinJSON);
  fs.writeFileSync("final.html", result, "utf-8");
}

migrateToJSON(data);

function findQuestionTableInJSON(json, questionListTableJSON) {
  if (typeof json == "string" || !json.content) return;
  for (const element of json.content) {
    findQuestionTableInJSON(element, questionListTableJSON);
  }
  if (json.type === "table") {
    Object.assign(questionListTableJSON, json);
    return;
  }
}

function isNewQuestionRow(row) {
  let flag = false;
  return function validateRow() {
    if (
      row?.type == "span" &&
      typeof row.content[0] == "string" &&
      /^\d+\.$/.test(row.content[0].trim())
    ) {
      flag = true;
    }
    if (Array.isArray(row?.content)) {
      for (const element of row.content) {
        row = element;
        validateRow(row);
      }
    }
    return flag;
  };
}

function randomizeQuestions(filteredQuestionsList) {
  const arr = [...filteredQuestionsList];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}
