export async function Log(stack, level, pkg, message) {
    const token = "YOUR_ACCESS_TOKEN";

    const response = await fetch(
        "http://4.224.186.213/evaluation-service/logs",
        {
            method: "POST",
           