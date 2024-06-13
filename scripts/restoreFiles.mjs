import { promisify } from "util";
import { exec } from "child_process";
import fs from "fs";
const exec1 = promisify(exec);

const fn = async () => {
    const output = await exec1("git diff --name-only --cached");
    if (
        output.stdout == null ||
        output.stdout.length === 0 ||
        output.stdout == ""
    ) {
        console.log("Aborting...");
        process.exit(-1);
    }
    const outputarr = output.stdout.split("\n");
    outputarr.forEach(async (item) => {
        if (fs.existsSync(item)) {
            await exec1(`git add ${item}`);
        }
    });
};

fn();
