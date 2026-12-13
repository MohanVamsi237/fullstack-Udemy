
import inquirer from "inquirer";

const answer = await inquirer.prompt([
    {
        message: "What is your URL?",
        name: "url"
    }
]);

console.log("You entered:", answer.url);
