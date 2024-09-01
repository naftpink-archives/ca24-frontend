import { promisify } from "util";
import { exec } from "child_process";
import fs from "fs";
const exec1 = promisify(exec);

const fn = async () => {
    try {
        const output = await exec1("git diff --name-only --cached");
        if (!output.stdout || output.stdout.trim().length === 0) {
            console.log("Aborting...");
            process.exit(-1);
        }

        const outputarr = output.stdout.split("\n").filter(Boolean);

        for (const item of outputarr) {
            if (fs.existsSync(item)) {
                try {
                    await exec1(`git add ${item}`);
                } catch (error) {
                    console.error(
                        `Error adding file ${item}: ${error.message}`,
                    );
                }
            }
        }
    } catch (error) {
        console.error(`Failed to execute command: ${error.message}`);
    }
};

fn();
