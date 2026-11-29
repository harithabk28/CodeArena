
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFile } = require("child_process");

const runJavaCode = (code, input = "", timeout = 5000) => {

    return new Promise((resolve) => {

        const tempDir = fs.mkdtempSync(
            path.join(os.tmpdir(), "coding-platform-")
        );

        const javaFile = path.join(tempDir, "Solution.java");

        let finished = false;

        const finish = (result) => {
            if (finished) return;

            finished = true;

            try {
                fs.rmSync(tempDir, {
                    recursive: true,
                    force: true
                });
            } catch (error) {
                console.error("Cleanup error:", error.message);
            }

            resolve(result);
        };

        try {
            fs.writeFileSync(javaFile, code, "utf8");
        } catch (error) {
            return finish({
                status: "Runtime Error",
                output: "",
                error: error.message
            });
        }

        // STEP 1: COMPILE JAVA
        execFile(
            "javac",
            ["Solution.java"],
            {
                cwd: tempDir,
                timeout,
                encoding: "utf8"
            },
            (compileError, stdout, stderr) => {

                if (compileError) {
                    return finish({
                        status: "Compilation Error",
                        output: "",
                        error: stderr || compileError.message
                    });
                }

                // STEP 2: EXECUTE JAVA
                const javaProcess = execFile(
                    "java",
                    ["Solution"],
                    {
                        cwd: tempDir,
                        timeout,
                        encoding: "utf8",
                        maxBuffer: 1024 * 1024
                    },
                    (runError, output, errorOutput) => {

                        if (runError) {

                            if (
                                runError.killed ||
                                runError.signal === "SIGTERM"
                            ) {
                                return finish({
                                    status: "Time Limit Exceeded",
                                    output: output || "",
                                    error: "Execution time exceeded"
                                });
                            }

                            return finish({
                                status: "Runtime Error",
                                output: output || "",
                                error: errorOutput || runError.message
                            });
                        }

                        return finish({
                            status: "Success",
                            output: output || "",
                            error: errorOutput || ""
                        });
                    }
                );

                // STEP 3: SEND INPUT TO JAVA
                if (!javaProcess.stdin) {
                    javaProcess.kill();

                    return finish({
                        status: "Runtime Error",
                        output: "",
                        error: "Java input stream is unavailable"
                    });
                }

                javaProcess.stdin.on("error", (error) => {
                    console.error("Java stdin error:", error.message);
                });

                javaProcess.stdin.end(String(input ?? ""));
            }
        );
    });
};

module.exports = {
    runJavaCode
};
