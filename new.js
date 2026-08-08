require("dotenv").config();
const { init } = require("@heyputer/puter.js/src/init.cjs");

const puter = init(process.env.PUTER_AUTH_TOKEN);

async function main() {
  const response = await puter.ai.chat("Xin chào, bạn là model nào?", {
    model: "deepseek/deepseek-v4-flash",
  });
  console.log(response.message.content);
}

main().catch(console.error);
