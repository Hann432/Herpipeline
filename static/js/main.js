
// =====================================
// HERPIPELINE LINUX LAB
// =====================================

const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

const commands = {
    help: "Available commands:\nhelp - Show available commands\npwd - Show current directory\nls - List files and folders\nwhoami - Show current user\nclear - Clear the terminal",

    pwd: "/home/learner",

    ls: "Desktop  Documents  Downloads  projects",

    whoami: "learner"
};

if (terminalInput && terminalOutput) {

    terminalInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            const command = terminalInput.value.trim();

            terminalOutput.textContent +=
                "\nlearner@herpipeline:~$ " + command + "\n";

            if (command === "clear") {

                terminalOutput.textContent = "";

            } else if (commands[command]) {

                terminalOutput.textContent += commands[command] + "\n";

            } else {

                terminalOutput.textContent +=
                    "Command not found: " + command +
                    ". Type help to see available commands.\n";

            }

            terminalInput.value = "";

        }

    });

}


// =====================================
// HERPIPELINE CI/CD PLAYGROUND
// =====================================

const runPipelineButton = document.getElementById("run-pipeline");
const pipelineStages = document.querySelectorAll(".pipeline-stages .stage");

if (runPipelineButton) {

    runPipelineButton.addEventListener("click", async function() {

        // Prevent multiple clicks while pipeline is running
        runPipelineButton.disabled = true;
        runPipelineButton.textContent = "Pipeline running...";

        // Reset all stages before starting
        pipelineStages.forEach(function(stage) {

            stage.style.opacity = "0.5";
            stage.style.border = "2px solid transparent";

        });

        // Run each pipeline stage one at a time
        for (const stage of pipelineStages) {

            stage.style.opacity = "1";
            stage.style.border = "2px solid #6b3fd4";

            await new Promise(resolve => setTimeout(resolve, 1200));

            stage.style.border = "2px solid #2fbf8f";

            const description = stage.querySelector("p");

            if (description) {
                description.textContent = "✓ Successful";
            }

        }

        // Pipeline completed
        runPipelineButton.textContent = "Pipeline successful! 🎉";
        runPipelineButton.disabled = false;

    });

}
